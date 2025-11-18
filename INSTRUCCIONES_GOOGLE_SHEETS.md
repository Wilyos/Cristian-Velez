# Instrucciones para conectar el formulario a Google Sheets

## Paso 1: Crear la Hoja de Cálculo

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea una nueva hoja de cálculo
3. Nómbrala como "Contactos - Sistemas NFC" (o el nombre que prefieras)
4. En la primera fila, agrega estos encabezados:
   - A1: `Fecha`
   - B1: `Nombre`
   - C1: `Teléfono`
   - D1: `Correo`
   - E1: `Empresa`

## Paso 2: Crear el Google Apps Script

1. En tu hoja de cálculo, ve a **Extensiones → Apps Script**
2. Borra todo el código que aparece por defecto
3. Copia y pega el siguiente código:

```javascript
function doPost(e) {
  try {
    // Obtener la hoja activa
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parsear los datos recibidos
    var data = JSON.parse(e.postData.contents);
    
    // Agregar una nueva fila con los datos
    sheet.appendRow([
      data.fecha,
      data.nombre,
      data.telefono,
      data.correo,
      data.empresa
    ]);
    
    // Responder con éxito
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Datos guardados correctamente'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Responder con error
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('El servicio está funcionando correctamente');
}
```

4. Guarda el proyecto con el nombre "Formulario Contacto NFC"

## Paso 3: Desplegar el Script

1. En el editor de Apps Script, haz clic en **Implementar → Nueva implementación**
2. Haz clic en el ícono de engranaje ⚙️ junto a "Seleccionar tipo"
3. Selecciona **Aplicación web**
4. Configura:
   - **Descripción**: "API para formulario de contacto"
   - **Ejecutar como**: "Yo" (tu cuenta)
   - **Quién tiene acceso**: "Cualquier persona"
5. Haz clic en **Implementar**
6. Copia la **URL de la aplicación web** que te proporciona
7. Haz clic en **Listo**

## Paso 4: Configurar la URL en tu sitio web

1. Abre el archivo `script.js`
2. Busca esta línea:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'TU_URL_DE_GOOGLE_APPS_SCRIPT_AQUI';
   ```
3. Reemplaza `'TU_URL_DE_GOOGLE_APPS_SCRIPT_AQUI'` con la URL que copiaste (debe verse algo así):
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```
4. Guarda el archivo

## Paso 5: Probar el formulario

1. Abre tu sitio web
2. Llena el formulario de contacto
3. Haz clic en "Enviar"
4. Verifica que los datos aparezcan en tu Google Sheet

## Notas Importantes

- La primera vez que despliegues el script, Google te pedirá autorizar el acceso a la hoja de cálculo
- Si haces cambios en el script, debes crear una nueva implementación o actualizar la existente
- Los datos se guardan en tiempo real en tu Google Sheet
- Puedes recibir notificaciones por correo configurando reglas en Google Sheets (Herramientas → Reglas de notificación)

## Solución de Problemas

**Si el formulario no envía datos:**
1. Verifica que la URL en `script.js` sea correcta
2. Asegúrate de que el script esté implementado como "Aplicación web"
3. Confirma que el acceso esté configurado como "Cualquier persona"
4. Abre la consola del navegador (F12) para ver posibles errores

**Para ver los logs del script:**
1. En Apps Script, ve a **Ejecuciones** en el menú lateral
2. Ahí verás el historial de todas las ejecuciones y posibles errores
