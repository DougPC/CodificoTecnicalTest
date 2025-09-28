// GRAFICANDO_D3/js/app.js

document.addEventListener('DOMContentLoaded', () => {
    const sourceDataInput = document.getElementById('sourceData');
    const updateDataButton = document.getElementById('updateDataButton');
    const errorMessageDiv = document.getElementById('errorMessage');
    const chartContainer = document.getElementById('chart');

    // Configuración inicial del gráfico (ahora con más espacio para las etiquetas del eje Y)
    const margin = { top: 20, right: 20, bottom: 30, left: 60 }; // Aumentado el margen izquierdo
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    // Escala de colores para las barras (garantizando 5 colores y sin repetición contigua)
    // d3.schemeCategory10 es una paleta con 10 colores. Tomamos los primeros 5.
    const colorScale = d3.scaleOrdinal(d3.schemeCategory10.slice(0, 5)); 

    // Función principal para dibujar/actualizar el gráfico
    function updateChart(data) {
        // Limpiar cualquier gráfico SVG anterior
        d3.select(chartContainer).html(''); 

        if (data.length === 0) {
            chartContainer.innerHTML = '<p>No hay datos válidos para mostrar.</p>';
            return;
        }

        // Crear el SVG para el gráfico
        const svg = d3.select(chartContainer)
            .append('svg')
            .attr('width', width + margin.left + margin.right)
            .attr('height', height + margin.top + margin.bottom)
            .append('g')
            .attr('transform', `translate(${margin.left},${margin.top})`);

        // NUEVAS ESCALAS PARA BARRAS HORIZONTALES:
        // Y-axis: Escala de Banda para la posición vertical de cada barra
        const yScale = d3.scaleBand()
            .range([height, 0]) // Desde abajo hacia arriba (o [0, height] si quieres invertir el orden)
            .padding(0.1)
            .domain(data.map((d, i) => i)); // El dominio son los índices de los datos

        // X-axis: Escala Lineal para la longitud horizontal de cada barra
        const xScale = d3.scaleLinear()
            .range([0, width])
            .domain([0, d3.max(data, d => d)]); // El dominio va de 0 al valor máximo de los datos


        // Dibujar barras
        svg.selectAll('.bar')
            .data(data)
            .enter()
            .append('rect')
            .attr('class', 'bar')
            .attr('y', (d, i) => yScale(i)) // Posición vertical de la barra (basada en el índice)
            .attr('x', 0)                  // Inicia desde el eje Y (x=0)
            .attr('height', yScale.bandwidth()) // Altura de la barra (espacio disponible para cada dato)
            .attr('width', d => xScale(d))     // Ancho de la barra (basado en el valor del dato)
            .attr('fill', (d, i) => {
                // Esta es la parte CLAVE para la rotación de colores
                return colorScale(i % 5); 
            });

        // Añadir etiquetas de valor en las barras
        svg.selectAll('.bar-label')
            .data(data)
            .enter()
            .append('text')
            .attr('class', 'bar-label')
            .attr('x', d => xScale(d) - 10) // Posición X: Ligeramente antes del final de la barra
            .attr('y', (d, i) => yScale(i) + yScale.bandwidth() / 2 + 4) // Posición Y: Centrado verticalmente en la barra
            .text(d => d);

        // Añadir eje X (Ahora es horizontal en la parte inferior)
        svg.append('g')
            .attr('transform', `translate(0,${height})`)
            .call(d3.axisBottom(xScale));

        // Añadir eje Y (Ahora es vertical y muestra las etiquetas de los datos)
        svg.append('g')
            .call(d3.axisLeft(yScale).tickFormat(i => `Dato ${i + 1}`)); // Muestra 'Dato 1', 'Dato 2', etc.

    }

    // --- El resto del código JS (processData y event listener) permanece igual ---
    function processData() {
        errorMessageDiv.textContent = ''; 
        const rawInput = sourceDataInput.value;
        const parts = rawInput.split(',').map(s => s.trim());
        let parsedData = [];

        if (rawInput === '') {
            errorMessageDiv.textContent = 'Por favor, ingrese números para el gráfico.';
            updateChart([]);
            return;
        }

        for (const part of parts) {
            if (part === '') continue; 

            const num = parseInt(part, 10);
            if (isNaN(num) || !Number.isInteger(num)) {
                errorMessageDiv.textContent = `"${part}" no es un número entero válido. Por favor, ingrese solo números enteros separados por comas.`;
                updateChart([]);
                return;
            }
            parsedData.push(num);
        }

        if (parsedData.length === 0) {
            errorMessageDiv.textContent = 'No se detectaron números válidos para graficar.';
            updateChart([]);
            return;
        }

        updateChart(parsedData);
    }

    updateDataButton.addEventListener('click', processData);

    sourceDataInput.value = '4,8,15,16,22,10,30,5'; // Más datos para ver la rotación de colores
    processData();
});