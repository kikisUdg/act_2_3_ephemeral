# IH730 – Actividad 2.3: Ephemeral Environments

Proyecto mínimo **Node.js + Express** para desplegar en **Heroku** y habilitar **Review Apps** (ambientes efímeros por PR).

## Requisitos
- Node.js 18+
- Git y cuenta en GitHub
- Heroku CLI y cuenta en Heroku

## Uso local
```bash
npm install
npm start
# abrir http://localhost:3000 y http://localhost:3000/health
```

## Despliegue en Heroku (CLI)
```bash
heroku login
heroku create ih730-act-2-3-<tu-alias-unico>
heroku git:remote -a ih730-act-2-3-<tu-alias-unico>
git init && git add . && git commit -m "feat: app minima Node + Express"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/act_2_3_ephemeral.git
git push -u origin main
git push heroku main
heroku open
```

## Review Apps (ambientes efímeros)
1. Crea un **Pipeline** en Heroku y conéctalo a tu repo de GitHub.
2. Activa **Enable Review Apps** (crear app por cada PR).
3. Abre un **Pull Request**: Heroku generará una **URL temporal**.
4. Cierra o mergea el PR: la Review App se **destruye** automáticamente.
