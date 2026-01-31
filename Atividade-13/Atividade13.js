class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function getFormValues() {
  return {
    nome: document.getElementById("nome").value.trim(),
    usuario: document.getElementById("usuario").value.trim(),
    senha: document.getElementById("senha").value,
    email: document.getElementById("email").value.trim(),
    idade: document.getElementById("idade").value.trim()
  };
}

function clearErrors() {
  document.querySelectorAll("[data-error-for]").forEach(el => (el.textContent = ""));
}

function showFieldError(field, message) {
  const el = document.querySelector(`[data-error-for="${field}"]`);
  if (el) el.textContent = message;
}

function showSuccess(show) {
  const box = document.getElementById("msgSucesso");
  box.style.display = show ? "block" : "none";
}

function validateRequired(value, field, label) {
  if (!value) {
    throw new ValidationError(field, `${label} é obrigatório.`);
  }
}

function validateUsername(value) {
  validateRequired(value, "usuario", "Usuário");
  if (value.length < 3) {
    throw new ValidationError("usuario", "Usuário deve ter pelo menos 3 caracteres.");
  }
}

function validatePassword(value) {
  validateRequired(value, "senha", "Senha");
  if (value.length < 6) {
    throw new ValidationError("senha", "Senha deve ter pelo menos 6 caracteres.");
  }
}

function validateEmail(value) {
  validateRequired(value, "email", "Email");
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (!emailOk) {
    throw new ValidationError("email", "Email inválido.");
  }
}

function validateAge(value) {
  validateRequired(value, "idade", "Idade");
  const idadeNum = Number(value);

  if (!Number.isFinite(idadeNum)) {
    throw new ValidationError("idade", "Idade deve ser um número.");
  }

  if (idadeNum < 18) {
    throw new ValidationError("idade", "É necessário ter 18 anos ou mais.");
  }
}

function validateName(value) {
  validateRequired(value, "nome", "Nome");
  if (value.length < 2) {
    throw new ValidationError("nome", "Nome muito curto.");
  }
}

function validateAll(data) {
  validateName(data.nome);
  validateUsername(data.usuario);
  validatePassword(data.senha);
  validateEmail(data.email);
  validateAge(data.idade);
}

const form = document.getElementById("formCadastro");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  showSuccess(false);

  const data = getFormValues();

  try {
    validateAll(data);

    showSuccess(true);
    form.reset();
  } catch (err) {
    if (err instanceof ValidationError) {
      showFieldError(err.field, err.message);
    } else {
      console.error(err);
      alert("Ocorreu um erro inesperado. Tente novamente.");
    }
  }
});