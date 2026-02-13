const http = require('http'); //importa o modulo nativo "http"
const colors = require('colors'); //impotta o modulo colors
const fs = require('fs'); //importa o modulo fire system para ler
const path = require('path'); //importa o modulo path para caminho e rotas se for express 

//simular dados de banco de dados
    const carros = [
        { id: 1, nome: "Carro 1", valor : 100 },
        { id: 2, nome: "Carro 2", valor : 200 },
        { id: 3, nome: "Carro 3", valor : 300 },
        { id: 4, nome: "Carro 4", valor : 400 }
    ];

//cria o servidor
//funçao callback que recebe a requisição (req) e resposta(res)
//req: informaçoes sobre o pedido do usuario
//res: objeto para enviar resposta ao cliente
const server = http.createServer((req, res) => {

    console.log(`Requisição recebida: ${req.url}`.green);

    // 1. Servir arquivos estáticos (imagens, css, js, etc)
    if (req.url !== '/' && req.url !== '/api/carros') {
        const filePath = path.join(__dirname, 'public', req.url);
        const extname = path.extname(filePath);
        let contentType = 'text/html';

        switch (extname) {
            case '.js':
                contentType = 'text/javascript';
                break;
            case '.css':
                contentType = 'text/css';
                break;
            case '.json':
                contentType = 'application/json';
                break;
            case '.png':
                contentType = 'image/png';
                break;
            case '.jpg':
            case '.jpeg':
                contentType = 'image/jpeg';
                break;
            case '.svg':
                contentType = 'image/svg+xml';
                break;
        }

        fs.readFile(filePath, (err, content) => {
            if (err) {
                // Se não achou o arquivo, cai no 404
                const file404 = path.join(__dirname, 'public', '404.html');
                fs.readFile(file404, 'utf8', (err404, content404) => {
                    res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
                    res.end(content404 || '404 Not Found');
                });
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content);
            }
        });
        return; // Importante: para não continuar executando o restante
    }

    // 2. Home
    if (req.url === '/') {
        const filePath = path.join(__dirname, 'public', 'index.html'); 
        fs.readFile(filePath, 'utf8', (err, content) => {
            if (err) { 
                res.writeHead(500);
                res.end('Erro do servidor');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                res.end(content);
            }
        });
    }
    // 3. API
    else if (req.url === '/api/carros') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify(carros));
    }
});


//configurar a porta do servidor
const PORT = 3000;

//inicia o servidor usar o listen na porta 3000
server.listen(PORT, () => {
    console.log(`Servidor rodando http://localhost:${PORT}`.green.bold);
});



