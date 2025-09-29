🚀 Prueba Técnica de Desarrollo Fullstack: Web API + Angular SPA
I. Visión General del Proyecto y Estado de Avance
Este repositorio presenta la resolución de una prueba técnica de desarrollo Fullstack, abarcando una Web API en .NET 8 (C#) y una Single Page Application (SPA) en Angular 17+.

A pesar de las restricciones de tiempo, he logrado completar el 100% de la Web API con todos los servicios REST solicitados, demostrando un sólido dominio del backend. Para la Web App en Angular, pude completar la implementación de la vista principal (Sales Date Prediction View), sentando las bases para el resto de la interfaz.



II. 🌟 Web API (Backend - .NET 8 / C#)
¡Estado: 100% Completa y Robusta!

La Web API ha sido desarrollada en .NET 8, utilizando C# y Dapper para un acceso eficiente a la base de datos (SQL Server). Se ha seguido estrictamente el patrón Repositorio-Servicio-Controlador y los principios SOLID para asegurar una arquitectura limpia, mantenible y escalable.

Características Destacadas:
Patrón Arquitectónico Sólido: Implementación rigurosa del patrón Repositorio-Servicio para una clara separación de responsabilidades y facilidad de testing.

Acceso a Datos Eficiente: Uso de Dapper para mapeo ORM ligero, garantizando alto rendimiento en las operaciones de base de datos.

Gestión de Dependencias (IoC/DI): Configuración completa del Inyector de Dependencias para todos los servicios y repositorios, facilitando la modularidad y probabiliadad.

Transacciones SQL Atómicas: El servicio de creación de órdenes (Add New Order) implementa una transacción T-SQL para garantizar la atomicidad de las inserciones en Sales.Orders y Sales.OrderDetails, manejando SCOPE_IDENTITY() de forma segura.

Robustez Validada: La API ha sido exhaustivamente probada con Swagger, verificando la funcionalidad y el manejo de parámetros de cada endpoint. Se corrigió un error crucial de nombre de columna (qty vs Quantity) durante el desarrollo, demostrando atención al detalle y capacidad de depuración.



## III. 📊 **Aplicación de Gráficos con D3.js (Vanilla JavaScript)**

**¡Estado: 100% Completa y Funcional\!**

Se ha desarrollado una aplicación Frontend independiente utilizando **Vanilla JavaScript** y la potente librería **D3.js (Data-Driven Documents)** para la creación dinámica de gráficos de barras.

### **Características Implementadas:**

  * **Entrada de Datos Dinámica:** Un `input` de texto permite al usuario ingresar números enteros separados por coma.
  * **Actualización en Vivo:** Un botón "Actualizar Gráfico" procesa los datos y renderiza un gráfico de barras interactivo.
  * **Validación Robusta:** Incluye validaciones del lado del cliente para asegurar que solo se procesen números enteros válidos, proporcionando feedback claro al usuario.
  * **Gráfico de Barras con D3.js:**
      * Utiliza las capacidades de D3.js para crear barras dinámicamente basadas en los datos ingresados.
      * **Asignación de Color Inteligente:** Las barras se visualizan con una paleta de 5 colores distintos, garantizando que barras contiguas **nunca** tengan el mismo color (ciclando la paleta de D3.js).
      * Muestra etiquetas de valor sobre cada barra y ejes X e Y para una fácil lectura.
      * El gráfico se renderiza en un contenedor SVG, demostrando control sobre la manipulación del DOM y las escalas de D3.js.

### **Consideraciones Adicionales:**

  * La aplicación es completamente auto-contenida (no requiere un backend ni comunicación con la Web API).
  * Se han seguido buenas prácticas de codificación en JavaScript (manipulación del DOM, manejo de eventos, validación).

