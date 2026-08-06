import http from 'http';
import RequestController from './controllers/requestController.js';

import { Server as IOServer } from 'socket.io';
import * as parser from 'socket.io-parser';
import IOController from './controllers/io.controller.js';

const server = http.createServer(
    (request, response) => new RequestController(request, response).handleRequest()
 );

// Le vote n'échange que de courtes chaînes JSON, jamais de pièces jointes
// binaires. On rejette donc tout paquet binaire à la source : un client
// malveillant ne peut plus faire bufferiser des fragments au serveur en
// annonçant des attachments qu'il n'enverra jamais.
class TextOnlyDecoder extends parser.Decoder {
    constructor(opts) {
        super({ ...opts, maxAttachments: 0 });
    }
}

const io = new IOServer(server, {
    parser: { ...parser, Decoder: TextOnlyDecoder },
    // Un sujet de vote fait quelques dizaines de caractères : 16 Ko est déjà
    // large. Au-delà, engine.io ferme la session au lieu d'accumuler.
    maxHttpBufferSize: 16 * 1024,
});
const ioController = new IOController(io);
io.on('connection', ioController.registerSocket.bind(ioController));

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});