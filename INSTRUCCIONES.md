# Instrucciones paso a paso (desde el iPhone)

Cuenta de GitHub: **estudiocitas**. Cada amiga tiene su propia carpeta (repositorio):

```
Mey:    página  https://estudiocitas.github.io/mey/
        panel   https://estudiocitas.github.io/mey/panel.html

Yanet:  página  https://estudiocitas.github.io/yanet/
        panel   https://estudiocitas.github.io/yanet/panel.html
```

La **página** se comparte con las clientas. El **panel** es solo para la dueña.

Todo es gratis. Lo que se ve en público es lo mismo que ven las clientas: nombre, servicios, precios, horarios y horas ocupadas (sin nombres). Las clientas, sus alergias, las notas y la clave **nunca** se suben: se quedan en el teléfono de cada amiga.

---

## Paso 1 · Crear la carpeta en GitHub (repositorio)

Entra con la cuenta **estudiocitas** (por ejemplo, en una pestaña privada de Safari).

```
1. Abre:  github.com/new
2. En "Repository name" escribe:  mey
   (para Yanet será:  yanet)
3. Marca "Public".
4. NO marques "Add a README file" ni ninguna otra casilla.
5. Toca el botón verde "Create repository".
```

## Paso 2 · Guardar y descomprimir la app en el iPhone

```
1. En el chat de Claude, toca el archivo app-citas.zip.
2. Toca el botón Compartir (cuadrado con flecha) → "Guardar en Archivos".
3. Elige "En mi iPhone" y toca "Guardar".
4. Abre la app "Archivos" → "En mi iPhone".
5. Toca una vez el archivo app-citas.zip: se crea una carpeta
   llamada "app-citas" con todos los archivos dentro.
```

## Paso 3 · Subir los archivos a GitHub

```
1. En Safari (cuenta estudiocitas), abre:  github.com/estudiocitas/mey
2. En la página de la carpeta vacía, toca el enlace azul
   "uploading an existing file".
   Si no lo ves: toca "aA" (o "•••") en la barra de Safari →
   "Solicitar sitio web de escritorio" y búscalo otra vez.
3. Toca "choose your files".
4. Toca "Elegir archivos" o "Explorar" y entra en la carpeta "app-citas".
5. Arriba a la derecha toca "Seleccionar" → "Seleccionar todo"
   → "Abrir". Deben ser 22 archivos.
6. Espera a que todos terminen de cargar.
7. Baja y toca el botón verde "Commit changes".
```

## Paso 4 · Encender la página (GitHub Pages)

```
1. En github.com/estudiocitas/mey toca "Settings" (arriba).
   En el móvil puede estar dentro del menú "•••".
2. En el menú, toca "Pages".
3. En "Source" elige "Deploy from a branch".
4. En "Branch" elige "main" y "/ (root)". Toca "Save".
5. Espera 1 o 2 minutos y abre:
   https://estudiocitas.github.io/mey/
```

## Paso 5 · Crear la clave de publicación del panel

Esta clave es la que deja que el panel de cada amiga guarde sus cambios. Haz **una clave para cada amiga**, cada una con permiso solo sobre su carpeta.

```
1. Con la cuenta estudiocitas, abre:
   github.com/settings/personal-access-tokens/new
2. "Token name":  panel-mey     (para Yanet: panel-yanet)
3. "Expiration": elige la fecha más lejana que deje
   (o "No expiration" si aparece).
4. "Repository access": "Only select repositories" → elige  mey
   (para Yanet:  yanet).
5. "Permissions" → "Repository permissions" → "Contents"
   → cámbialo a "Read and write".
6. Toca "Generate token" (y confirma si te lo pide).
7. Copia la clave (empieza por github_pat_...).
   Solo se muestra UNA vez: pégala enseguida en el panel (paso 6).
```

## Paso 6 · Preparar el panel en el teléfono de la amiga

```
1. En SU teléfono abre:  https://estudiocitas.github.io/mey/panel.html
2. Toca la pestaña "Publicar" ("Publicar" / "Publish").
3. Rellena (normalmente ya salen escritos el usuario y el repositorio):
   - Usuario de GitHub:       estudiocitas
   - Nombre del repositorio:  mey        (Yanet: yanet)
   - Rama:                    main
   - Clave de publicación:    (pega la clave github_pat_...)
4. Toca "Guardar conexión" y después "Probar conexión".
   Debe salir: "Conexión correcta: ya puedes publicar."
5. Instala el panel como app (ver más abajo).
```

Luego, en la pestaña **"Mi página"**: nombre, nombre corto, iniciales, Instagram, WhatsApp con código de país, dónde atiende, formas de pago e idioma con el que abre. En **"Servicios"** pone sus servicios con precio. En **"Horario"** marca sus días y horarios. Al final toca **"Publicar cambios"**.

Para **Yanet**: nombre "Yanet …", iniciales, su WhatsApp con +55 e "Idioma con el que abre: Português".

---

## Cómo se usa en el día a día

```
1. La clienta abre la página, elige día, horario y servicio, escribe
   su nombre y toca "Enviar por WhatsApp". El mensaje ya va escrito
   y lleva un código, por ejemplo:  #R 2026-12-03 10-12 nails
2. La dueña copia ese mensaje en WhatsApp, abre su panel → "Agenda"
   → lo pega en el primer cuadro → "Añadir a la agenda".
3. Toca "Confirmar". Si choca con otra cita confirmada, el panel avisa.
4. Toca "Avisar por WhatsApp" para mandarle la confirmación.
5. Toca "Publicar cambios": en 1 o 2 minutos ese horario sale como
   "Ocupado" en la página.
```

- **Bloquear días u horarios**: "Horario" → "Bloquear". El motivo solo lo ve ella.
- **Clientas** (alergias, objetivos, notas): pestaña "Clientas". Es privado y nunca se publica.

## Apariencia y entrenos (desde el panel)

```
Apariencia: panel → "Mi página" → tarjeta "Apariencia" → elige uno de los
5 temas → "Publicar cambios". Cada clienta también puede cambiar los colores
solo en su teléfono con el botón de la paleta (arriba en la página).

Entrenos: panel → pestaña "Entrenos" → "Empezar con los de ejemplo" o
"Nuevo entreno" → ponle nombre, marca los días, añade ejercicios de la
biblioteca (39) con series y repeticiones → "Publicar cambios".
Si no publicas entrenos, las clientas ven 4 entrenos de ejemplo.
```

## Instalar como app

```
iPhone (Safari):
1. Abre el enlace en Safari.
2. Toca Compartir (cuadrado con flecha hacia arriba).
3. "Agregar a pantalla de inicio" → "Agregar".

Android (Chrome):
1. Abre el enlace en Chrome.
2. Toca los tres puntos ⋮ → "Instalar aplicación"
   o "Agregar a pantalla principal".
```

En iPhone **hay que instalar el panel así**: si solo se abre en Safari y no se usa durante varios días, el iPhone puede borrar sus datos guardados.

## Copia de seguridad (cada semana)

```
Panel → "Publicar" → "Descargar copia".
Guarda ese archivo (por ejemplo, mándatelo por WhatsApp a ti misma).
En otro teléfono: "Restaurar desde una copia" y eliges el archivo.
La clave de GitHub no va en la copia: hay que volver a pegarla.
```

## Problemas comunes

```
"La clave no es válida o caducó"  → crea otra clave (paso 5) y pégala.
"No encuentro el repositorio"     → revisa usuario y repositorio, y que
                                    la clave tenga permiso sobre él.
"No hay conexión a internet"      → no se pierde nada: publica con señal.
No veo los cambios en la página   → espera 2 minutos y recarga.
```

## Bueno saber

- No hay cobro con tarjeta dentro de la app: el pago se acuerda por WhatsApp o en persona.
- La reserva queda pendiente hasta que la dueña confirma. Una vez que confirma y publica, ese horario sale como "Ocupado".
- El entreno del día, la nutrición y el mapa muscular son contenido de ejemplo y todavía no se editan desde el panel.

## Licencias

Mapa muscular: @emmorts/body-muscles (Apache-2.0). Grupos musculares: free-exercise-db (Unlicense). Letras Marcellus y Manrope: SIL Open Font License 1.1 (archivos LICENCIA-*.txt).
