import { getEntryFromMessage, processMessage } from ".."

describe('Test MessageProcessor', () => {

    const URL = 'https://ABCD';
    const msg = `${URL} #arms #chest ❤️`

    it('get entry from message', () => {

        expect(getEntryFromMessage(msg)).toStrictEqual({
            date: '2026-03-29',
            link: URL,
            tags: ['#arms', '#chest'],
            emojis: ['❤️']
        })
    })

    it.only(`store entry in google sheets`, async () => {
        const res = await processMessage(msg);
        expect(res).toBe({})
    })
})