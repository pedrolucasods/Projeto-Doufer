module.exports = (req, res, next) => {
  req.rotaAnterior = req.session.ultimaRota || '/';

  const aceitaHtml = req.headers.accept && req.headers.accept.includes('text/html');

  const ehPagina = req.method === 'GET' 
    && aceitaHtml
    && !req.xhr 
    && !req.path.includes('.')
    && !['/login', '/logout'].includes(req.path);

  if (ehPagina) {
    req.session.ultimaRota = req.originalUrl;
  }

  next();
};