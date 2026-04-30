// Validação simples para manter a página didática.
// O código foi escrito de forma legível para os alunos acompanharem.

const formulario = document.querySelector('#form-web');
const campoNome = document.querySelector('#nome');
const campoEmail = document.querySelector('#email');
const campoMensagem = document.querySelector('#mensagem');
const retorno = document.querySelector('#retorno');

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function limparEstado() {
  [campoNome, campoEmail, campoMensagem].forEach((campo) => {
    campo.classList.remove('erro', 'ok');
  });
  retorno.className = '';
}

function marcarErro(campo) {
  campo.classList.add('erro');
}

function marcarOk(campo) {
  campo.classList.add('ok');
}

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  limparEstado();

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const mensagem = campoMensagem.value.trim();
  let valido = true;

  if (nome === '') {
    marcarErro(campoNome);
    valido = false;
  } else {
    marcarOk(campoNome);
  }

  if (email === '' || !emailValido(email)) {
    marcarErro(campoEmail);
    valido = false;
  } else {
    marcarOk(campoEmail);
  }

  if (mensagem === '') {
    marcarErro(campoMensagem);
    valido = false;
  } else {
    marcarOk(campoMensagem);
  }

  if (!valido) {
    retorno.textContent = 'Verifique os campos destacados e tente novamente.';
    retorno.className = 'erro';
    return;
  }

  retorno.textContent = 'Mensagem enviada com sucesso pela Web 1993.';
  retorno.className = 'sucesso';
  formulario.reset();
});
