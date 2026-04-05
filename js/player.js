// Clase para el jugador (pájaro)
class Player {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = 100;
        this.y = canvas.height / 2;
        this.width = 30;
        this.height = 30;
        this.velocityY = 0;
        this.gravity = 0.5;
        this.jumpPower = -10;
        this.color = '#FFD700';
    }

    // Aplicar gravedad
    update() {
        this.velocityY += this.gravity;
        this.y += this.velocityY;

        // Limitar que no salga del canvas
        if (this.y + this.height > this.canvas.height) {
            this.y = this.canvas.height - this.height;
            this.velocityY = 0;
        }
        if (this.y < 0) {
            this.y = 0;
            this.velocityY = 0;
        }
    }

    // Saltar
    jump() {
        this.velocityY = this.jumpPower;
    }

    // Dibujar el pájaro
    draw(ctx) {
        // Cuerpo del pájaro
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // Ojo
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(this.x + 20, this.y + 10, 4, 0, Math.PI * 2);
        ctx.fill();

        // Pico
        ctx.fillStyle = 'orange';
        ctx.beginPath();
        ctx.moveTo(this.x + this.width, this.y + 12);
        ctx.lineTo(this.x + this.width + 8, this.y + 12);
        ctx.lineTo(this.x + this.width, this.y + 18);
        ctx.closePath();
        ctx.fill();
    }

    // Obtener posición para colisiones
    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}