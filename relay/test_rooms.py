import asyncio
import unittest
from aiohttp.test_utils import AioHTTPTestCase
import app

class RoomTest(AioHTTPTestCase):
    async def get_application(self):
        return app.application()

    async def connect(self, op, **extra):
        s = await self.client.ws_connect('/play', origin=app.ORIGIN)
        await s.send_json(dict(op=op, protocol=1, **extra))
        return s, await s.receive_json(timeout=2)

    async def test_match(self):
        self.assertEqual((await self.client.get('/healthz')).status,200)
        a,host = await self.connect('create')
        code = host['code']
        self.assertTrue(host['host'])
        self.assertRegex(code, r'^[0-9]{6}$')
        b,guest = await self.connect('join',code=code)
        self.assertFalse(guest['host'])
        for s in (a,b):
            self.assertEqual((await s.receive_json(timeout=2))['op'],'paired')
        self.assertEqual((await self.connect('join',code=code))[1]['reason'],'full')
        self.assertEqual((await self.connect('resume',code=code,token='bad'))[1]['reason'],'expired')
        state = dict(op='state',d={'t':[1,2,3]})
        await a.send_json(state)
        self.assertEqual(await b.receive_json(timeout=2),state)
        await b.close()
        self.assertEqual((await a.receive_json(timeout=2))['op'],'away')
        b,resumed = await self.connect('resume',code=code,token=guest['token'])
        self.assertEqual(guest,resumed)
        for s in (a,b):
            self.assertEqual((await s.receive_json(timeout=2))['op'],'paired')
        self.assertEqual(await b.receive_json(timeout=2),state)
        await b.send_json(state)
        self.assertEqual(await a.receive_json(timeout=2),state)
        await b.send_json({'op':'leave'})
        self.assertEqual((await a.receive_json(timeout=2))['op'],'end')
        self.assertEqual((await self.connect('join',code=code))[1]['reason'],'missing')
