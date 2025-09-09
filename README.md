# 🌱 Juego de Hidratación - Water Plant Game

Un juego interactivo diseñado para fomentar el hábito de beber agua regularmente. Tu planta virtual depende de tu hidratación diaria para mantenerse viva y saludable.

## 🎮 Características del Juego

- **Planta Virtual Interactiva**: Una planta que cambia de estado según tu hidratación
- **Reloj en Tiempo Real**: Muestra la hora actual y el progreso del día
- **Sistema de Registro**: Formulario fácil para registrar vasos de agua consumidos
- **Estados Visuales**: 6 estados diferentes de la planta (saludable, secándose, moribunda, etc.)
- **Persistencia de Datos**: Los datos se guardan automáticamente en el navegador
- **Estadísticas en Tiempo Real**: Seguimiento del progreso diario y semanal

## 🌿 Estados de la Planta

| Estado | Vasos Faltantes | Descripción Visual |
|--------|----------------|-------------------|
| 🌱 **Saludable** | 0-5 | Planta verde con flores |
| 🌿 **Ligeramente Seca** | 5-10 | 2 hojas secas |
| 🍂 **Secándose** | 10-15 | 4 hojas secas |
| ⚠️ **Urgencia Hídrica** | 15-20 | Planta muy seca con alerta |
| 💀 **Moribunda** | 20-24 | Planta casi muerta |
| ☠️ **Muerta** | 24+ | Planta completamente muerta |

## 🎯 Objetivo del Juego

- **Meta Diaria**: 8 vasos de agua (2 litros)
- **Vida de la Planta**: 24 puntos de salud máxima
- **Pérdida de Salud**: 8 puntos por día sin agua
- **Recuperación**: 1 punto por vaso de agua consumido

## 🚀 Cómo Jugar

1. **Registra tu hidratación**: Haz clic en "💧 Dar Agua" para abrir el formulario
2. **Selecciona la cantidad**: Elige cuántos vasos de agua has bebido
3. **Observa los cambios**: Tu planta cambiará de estado según tu hidratación
4. **Mantén el hábito**: Bebe agua regularmente para mantener tu planta viva

## 🛠️ Tecnologías Utilizadas

- **Next.js 15** con App Router
- **React 18** con TypeScript
- **Tailwind CSS** para estilos
- **LocalStorage** para persistencia de datos
- **Hooks personalizados** para lógica del juego

## 📦 Instalación y Uso

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**:
   ```
   http://localhost:3000
   ```

## 🎨 Características de Diseño

- **Diseño Responsivo**: Funciona en móviles, tablets y escritorio
- **Interfaz Intuitiva**: Fácil de usar para cualquier edad
- **Animaciones Suaves**: Transiciones fluidas entre estados
- **Colores Motivacionales**: Paleta de colores que incentiva la hidratación

## 💡 Consejos para el Juego

- **Establece recordatorios**: Programa alarmas para beber agua
- **Usa el reloj**: Observa el tiempo para mantener un horario regular
- **Revisa las estadísticas**: Monitorea tu progreso diario
- **No dejes morir tu planta**: ¡Es tu motivación para mantenerte hidratado!

## 🔄 Reiniciar el Juego

Si tu planta muere, puedes revivirla haciendo clic en "🌱 Revivir Planta" para comenzar de nuevo.

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Dispositivos móviles y tablets
- ✅ Modo offline (datos guardados localmente)

---

**¡Disfruta hidratándote y manteniendo tu planta virtual feliz! 🌱💧**