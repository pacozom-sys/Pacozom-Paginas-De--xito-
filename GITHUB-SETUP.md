# 🚀 Guía Rápida: Subir a GitHub

> **Última vez actualizada:** 6 de febrero de 2026

## ✅ Pre-requisitos

1. Tener [Git](https://git-scm.com/) instalado
2. Tener una cuenta en [GitHub](https://github.com)
3. Esta carpeta limpia sin duplicados

## 🎯 Paso a Paso (Súper Simple)

### Opción A: Desde GitHub Web (Sin Terminal)

1. **Ve a GitHub.com** y crea un nuevo repositorio
   - Nombre: `pagina-blog` (o el que prefieras)
   - Descripción: "Plataforma web responsiva con HTML5, CSS3 y JavaScript"
   - Público o Privado: Tu decisión
   - NO inicialices con README (ya tienes uno)

2. **Descarga el repositorio vacío**
   ```
   https://github.com/tu-usuario/pagina-blog
   ```

3. **Copia esta carpeta dentro**
   - Arrastra todos los archivos de `pagina-blog-clean/` al repositorio

4. **Sincroniza con Git**
   - Abre Git Bash o PowerShell en la carpeta
   - Ejecuta:
   ```bash
   git add .
   git commit -m "Initial commit: Plataforma web Pacozom lista para producción"
   git push origin main
   ```

---

### Opción B: Desde Terminal (Recomendado)

#### En PowerShell (Windows):

```powershell
cd c:\Users\pacoz\Desktop\pagina-blog-clean

# Inicializar Git
git init

# Agregar todos los archivos
git add .

# Crear primer commit
git commit -m "Initial commit: Plataforma Pacozom"

# Agregar repositorio remoto (reemplaza con tu URL)
git remote add origin https://github.com/tu-usuario/pagina-blog.git

# Cambiar rama a main si es necesario
git branch -M main

# Subir a GitHub
git push -u origin main
```

#### En Terminal Mac/Linux:

```bash
cd ~/Desktop/pagina-blog-clean

git init
git add .
git commit -m "Initial commit: Plataforma Pacozom"
git remote add origin https://github.com/tu-usuario/pagina-blog.git
git branch -M main
git push -u origin main
```

---

## 🔑 Información Importante

### URLs de Repositorio

- **HTTPS** (Recomendado si no tienes SSH):
  ```
  https://github.com/tu-usuario/pagina-blog.git
  ```

- **SSH** (Si tienes SSH configurado):
  ```
  git@github.com:tu-usuario/pagina-blog.git
  ```

### Estructura Garantizada

✅ **Sin duplicados** - Todo limpio y organizado  
✅ **Funcional** - Todos los links internos funcionan  
✅ **Responsive** - Testeado en móvil y desktop  
✅ **.gitignore** - Configurado profesionalmente  
✅ **README.md** - Documentación completa  

---

## 🌐 Habilitar GitHub Pages (Opcional)

Una vez subido a GitHub:

1. Ve a **Settings** > **Pages**
2. Selecciona Branch: **main**
3. Folder: **/ (root)**
4. Espera 2-3 minutos
5. Tu sitio estará en: `https://tu-usuario.github.io/pagina-blog`

---

## 🐛 Troubleshooting

### Error: "Authentication failed"
→ Usa HTTPS en lugar de SSH, o [configura SSH en GitHub](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

### Error: "403 Forbidden"
→ Asegúrate de tener crear repositorios en tu cuenta

### Los cambios no aparecen
→ Espera unos segundos y recarga la página de GitHub

### Git no reconoce comandos
→ Reinstala Git desde https://git-scm.com/

---

## 📊 Estadísticas de Este Proyecto

- **Archivos totales:** 47
- **HTMLs:** 10 páginas principales
- **CSS:** 11 archivos modularizados
- **JavaScript:** 14 scripts funcionales
- **Tamaño:** ~800 KB (aproximado)
- **Responsiva:** ✅ Sí (móvil, tablet, desktop)

---

## 🎓 Datos Útiles Posteriores

### Para clonar este repo en otra máquina:

```bash
git clone https://github.com/tu-usuario/pagina-blog.git
cd pagina-blog
```

### Para actualizar cambios posteriores:

```bash
# Hacer cambios locales
# ...

git add .
git commit -m "Descripción del cambio"
git push
```

---

## ✨ ¡Listo!

Tu proyecto está 100% preparado. Simplemente:

1. Crea repositorio en GitHub
2. Ejecuta los comandos git anteriores
3. ¡Listo! 🎉

**No hay más problemas de "100+ archivos". Todo está limpio y listo para producción.**

---

**¿Preguntas?** Revisa la [documentación oficial de Git](https://git-scm.com/doc) o [GitHub Docs](https://docs.github.com).
