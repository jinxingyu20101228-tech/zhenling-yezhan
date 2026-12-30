"""Two seats per room. Single-process relay, no accounts or persistent storage."""
import asyncio
import json
import os
import secrets
import time
from aiohttp import web, WSMsgType

ORIGIN = "https://zlyz.onrender.com"
LEGACY_ORIGIN = "https://jinxingyu20101228-tech.github.io"
GAME_ORIGINS = frozenset((ORIGIN, LEGACY_ORIGIN))
GRACE = 35
rooms = {}
attempts = {}


class Seat:
    def __init__(self):
        self.token = secrets.token_urlsafe(24)
        self.ws = self.timer = self.latest = None

    async def send(self, msg):
        socket = self.ws
        if socket is None or socket.closed:
            return
        try:
            await asyncio.wait_for(socket.send_json(msg), timeout=3)
        except (OSError, asyncio.TimeoutError, RuntimeError):
            await socket.close()


async def expire(code, room):
    if rooms.get(code) is not room:
        return
    del rooms[code]
    for seat in room:
        if seat.timer:
            seat.timer.cancel()
        await seat.send({"op": "end"})
        if seat.ws:
            await seat.ws.close()


async def play(request):
    if request.headers.get("Origin") not in GAME_ORIGINS:
        raise web.HTTPForbidden()
    ws = web.WebSocketResponse(max_msg_size=16384, heartbeat=15, compress=False)
    await ws.prepare(request)
    room = seat = None
    code = ""
    async def error(reason):
        await ws.send_json({"op": "error", "reason": reason})
        return ws

    try:
        msg = await ws.receive_json(timeout=10)
        if not isinstance(msg, dict) or msg.get("protocol") != 1:
            return await error("version")
        op = msg.get("op")
        code = msg.get("code", "")
        if not isinstance(code, str):
            return await error("missing")
        # Only count new attempts, so a reconnect keeps its reserved seat.
        if op != "resume":
            ip = request.headers.get("X-Forwarded-For", request.remote or "").split(",")[0].strip()
            now = time.monotonic()
            if len(attempts) > 4096:
                attempts.clear()
            start, count = attempts.get(ip, (now, 0))
            if now-start >= 30:
                start, count = now, 0
            attempts[ip] = (start, count+1)
            if count >= 40:
                return await error("busy")
        if op == "create":
            if len(rooms) >= 500:
                return await error("busy")
            while True:
                code = str(100000 + secrets.randbelow(900000))
                if code not in rooms:
                    break
            rooms[code] = [Seat()]
            index = 0
        elif op == "join":
            if code not in rooms:
                return await error("missing")
            if len(rooms[code]) == 2:
                return await error("full")
            rooms[code].append(Seat())
            index = 1
        elif op == "resume":
            token = msg.get("token")
            if not isinstance(token, str) or code not in rooms:
                return await error("expired")
            index = next((i for i, p in enumerate(rooms[code]) if p.token == token), None)
            if index is None:
                return await error("expired")
        else:
            return await error("version")

        room = rooms[code]
        seat = room[index]
        if seat.timer:
            seat.timer.cancel()
            seat.timer = None
        old, seat.ws = seat.ws, ws
        if old:
            asyncio.create_task(old.close())
        await ws.send_json({"op":"seat", "host":index==0, "code":code, "token":seat.token})
        if len(room) == 2:
            other = room[1-index]
            await seat.send({"op":"paired", "away":other.ws is None})
            await other.send({"op":"paired", "away":False})
            if other.latest:
                await seat.send(other.latest)
        budget, since = 240, time.monotonic()
        async for packet in ws:
            if seat.ws is not ws or rooms.get(code) is not room or packet.type != WSMsgType.TEXT:
                break
            now = time.monotonic()
            budget = min(240, budget+(now-since)*100)-1
            since = now
            if budget < 0:
                break
            data = json.loads(packet.data)
            if not isinstance(data, dict):
                break
            cmd = data.get("op")
            if cmd == "leave":
                await expire(code, room)
                break
            if cmd == "ping":
                await seat.send({"op":"pong"})
            elif cmd == "state" and len(room) == 2 and isinstance(data.get("d"), dict):
                seat.latest = {"op":"state", "d":data["d"]}
                await room[1-index].send(seat.latest)
    except (ValueError, TypeError, OSError, asyncio.TimeoutError, RuntimeError):
        pass
    finally:
        if seat and seat.ws is ws and rooms.get(code) is room:
            seat.ws = None
            seat.timer = asyncio.get_running_loop().call_later(
                GRACE, lambda: asyncio.create_task(expire(code, room)))
            if len(room) == 2:
                await room[1-index].send({"op":"away"})
        await ws.close()
    return ws


async def health(request):
    return web.json_response({"service":"zhenling-rooms","protocol":1,"ok":True},
                             headers={"Cache-Control":"no-store", "Access-Control-Allow-Origin":request.headers.get("Origin") if request.headers.get("Origin") in GAME_ORIGINS else ORIGIN, "Vary":"Origin"})


def application():
    app = web.Application()
    app.add_routes([web.get("/healthz",health), web.get("/play",play)])
    return app


if __name__ == "__main__":
    web.run_app(application(), host="0.0.0.0", port=int(os.getenv("PORT","10000")), access_log=None)
