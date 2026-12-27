# Portfólio — Asafe Augusto Ponciano

Site estático desenvolvido com HTML5 semântico, CSS3 e JavaScript ES6+.

## Estrutura

```text
projeto-web-01/
├── index.html
├── assets/
│   └── (adicione sua foto como foto.jpg)
├── css/
│   └── style.css
├── js/
│   └── script.js
├── netlify.toml
├── README.md
└── .gitignore
```

## Executar localmente

Abra `index.html` no navegador. Para testar com servidor local, use a extensão Live Server do VS Code ou outro servidor estático.

## Personalizar a foto

Adicione uma fotografia autorizada sua em `assets/foto.jpg`. Se ela não existir, o layout apresenta um placeholder e a seção GitHub carrega o avatar público do perfil.

## Integração GitHub

O JavaScript consulta os endpoints públicos:

- `https://api.github.com/users/asafeponciano`
- `https://api.github.com/users/asafeponciano/repos?per_page=100&sort=updated`

São exibidos repositórios públicos originais, sem associar automaticamente os projetos descritos a repositórios não confirmados. A API pública possui limite de requisições.

## Formulário

O formulário faz validação no navegador. **Não envia e-mail** e não usa EmailJS ou qualquer serviço de envio. O contato disponível é `asafeponciano@gmail.com`.

## Publicar no Netlify

Crie ou selecione o site correto no Netlify e publique esta pasta como diretório de publicação. O arquivo `netlify.toml` configura a publicação da raiz do projeto.

## Observações

- Nenhum nível de proficiência foi atribuído às tecnologias.
- KITCHO está identificado como conceito.
- O laboratório de cibersegurança é descrito como ambiente controlado de estudos.
- Matrícula e dados escolares identificáveis não foram publicados.
