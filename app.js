import express from 'express';
import {createProxyMiddleware} from 'http-proxy-middleware';


const port = process.env.port || 3000;
const app = express();

app.use(
    '/api/hello', 
    createProxyMiddleware({
        target: 'http://hello:3002',
        changeOrigin: true,
        pathRewrite: {'^/api/hello': '/' }
    })
);



app.use(
    '/api/index', 
    createProxyMiddleware({
        target: 'http://index:3003',
        changeOrigin: true,
        pathRewrite: {'^/api/index': '/' }
    })
);


app.listen(port);

export default app;