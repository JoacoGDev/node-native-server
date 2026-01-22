import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { json } from 'node:stream/consumers';

process.loadEnvFile();

const port = process.env.PORT ?? 3000;

function sendJson(res, statusCode, data) {
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));

}

const users = [
    {
        "id": 1,
        "name": "Joaco Gil"
    },
    {
        "id": 2,
        "name": "Lucas Martinez"
    },
    {

        "id": "6b844204-4b44-461d-a193-3e8286708233",
        "name": "Juancito Juancito",
    },
    {

        "id": "e777364a-3625-45e2-8e2d-0a57f05f6ab5",
        "name": "Sofia Perez",
    }
]


const server = createServer(async (req, res) => {

    const { method, url } = req;
    const [pathName, queryString] = url.split('?');

    const searchParams = new URLSearchParams(queryString ?? '');



    if (method === 'GET') {

        console.log(searchParams.get('offset'));
        console.log(searchParams.get('limit'));

        if (pathName === '/') {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            return res.end("Hello, World!");
        }

        if (pathName === '/users') {


            const limit = Number(searchParams.get('limit')) || users.length;
            const offset = Number(searchParams.get('offset')) || 0;

            const paginatedUsers = users.slice(offset, offset + limit);
            return sendJson(res, 200, paginatedUsers);

        }

        if (pathName === '/health') {
            return sendJson(res, 200, { status: 'ok', uptime: process.uptime() });
        }

    }

    if (method === 'POST') {
        if (pathName === '/users') {

            let body;
            try {
                body = await json(req);
            } catch (err) {
                return sendJson(res, 400, { error: "Invalid JSON" });
            }

            if (!body || !body.name) {
                return sendJson(res, 400, { error: 'Name is required' });
            }

            const newUser = {
                name: body.name,
                id: randomUUID()
            }

            users.push(newUser);

            return sendJson(res, 201, newUser);
        }
    }


    
    return sendJson(res, 404, { error: 'Not Found' });
})

server.listen(port, () => {
    const address = server.address();
    console.log(`Server is listening on port http://localhost:${address.port}`);
})