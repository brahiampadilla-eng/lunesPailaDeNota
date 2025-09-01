class Autor {
    constructor(nombre, nacionalidad, fechaNacimiento) {
        this.nombre = nombre;
        this.nacionalidad = nacionalidad;
        this.fechaNacimiento = fechaNacimiento;
        this.librosEscritos = [];
    }

    escribirLibro(titulo, labor, precio) {
        const libro = new Libro(titulo, labor, precio, this, null);
        this.librosEscritos.push(libro);
        return libro;
    }

    obtenerBibliografia() {
        return this.librosEscritos;
    }
}


class Libro {
    constructor(titulo, labor, precio, autor, comprador) {
        this.titulo = titulo;
        this.labor = labor;
        this.precio = precio;
        this.autor = autor;
        this.resenas = [];
        this.autores = [];
        this.comprador = comprador || null;
    }

    agregarAutor(autor) {
        this.autores.push(autor);
    }

    agregarResena(resena) {
        this.resenas.push(resena);
        return resena;
    }
}


class Seccion {
    constructor(nombre, descripcion, tipo, catalogo) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipo = tipo;
        this.estanterias = [];
        this.catalogo = catalogo;
    }

    agregarEstanteria(estanteria) {
        this.estanterias.push(estanteria);
    }
}


class Cliente {
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.librosComprados = [];
    }

    comprarLibro(libro) {
        this.librosComprados.push(libro);
    }

    escribirResena(libro, contenido, calificacion) {
        return libro.agregarResena(contenido, calificacion, new Date(), this);
    }
}


class Estanteria {
    constructor(id, tipo, capacidad, seccion) {
        this.id = id;
        this.tipo = tipo;
        this.capacidad = capacidad;
        this.libros = [];
        this.seccion = seccion;
    }

    organizarLibros(criterio = 'titulo') {
        this.libros.sort((a, b) => 
            criterio === 'titulo' ? a.titulo.localeCompare(b.titulo) : 
            criterio === 'autor' ? a.autor.nombre.localeCompare(b.autor.nombre) : 
            a.precio - b.precio
        );
    }

    obtenerCapacidadDisponible() {
        return this.capacidad - this.libros.length;
    }

    agregarLibro(libro) {
        if (this.obtenerCapacidadDisponible() > 0) {
            this.libros.push(libro);
            return true;
        }
        return false;
    }
}


class Catalogo {
    constructor(nombre) {
        this.nombre = nombre;
        this.fechaCreacion = new Date();
        this.activo = true;
        this.secciones = [];
    }

    buscarLibro(titulo) {
        for (const seccion of this.secciones) {
            for (const estanteria of seccion.estanterias) {
                const libro = estanteria.libros.find(l => 
                    l.titulo.toLowerCase().includes(titulo.toLowerCase()));
                if (libro) return libro;
            }
        }
        return null;
    }

    agregarSeccion(seccion) {
        this.secciones.push(seccion);
    }
}

class Factura {
    constructor(numero, fecha, total, lineaDeDetalle) {
        this.numero = numero;
        this.fecha = fecha;
        this.total = total;
        this.lineaDeDetalle = lineaDeDetalle;
    }

    calcularTotal() {
        return this.total;
    }
}

class LineaDetalle {
    constructor(cantidad, precioUnitario) {
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
        this.subtotal = cantidad * precioUnitario;
    }

    calcularSubtotal() {
        this.subtotal = this.cantidad * this.precioUnitario;
        return this.subtotal;
    }

    actualizarCantidad(nuevaCantidad) {
        this.cantidad = nuevaCantidad;
        return this.calcularSubtotal();
    }
}


const autor1 = new Autor("Gabriel García Márquez", "Colombiano", new Date("1927-03-06"));
const autor2 = new Autor("Isabel Allende", "Chilena", new Date("1942-08-02"));


const libro1 = autor1.escribirLibro("Cien años de soledad", "Novela", 20.000, autor1, null);
const libro2 = autor2.escribirLibro("La casa de los espíritus", "Novela", 25.000, autor2, null);

autor1.escribirLibro("Cien años de soledad", "Novela", 20.000);
autor1.obtenerBibliografia();

const estanteria1 = new Estanteria("E001", "Novela", 10);
estanteria1.agregarLibro(libro1);
estanteria1.agregarLibro(libro2);


const seccion1 = new Seccion("Literatura", "Obras literarias", "Ficción");
seccion1.agregarEstanteria(estanteria1);


const catalogo = new Catalogo("Principal");
catalogo.agregarSeccion(seccion1);


const lector1 = new Lector("María", "maria@email.com", "555-1234");
lector1.escribirResena(libro1, "Excelente libro", 5);


const factura1 = new Factura("F-001", new Date());
factura1.agregarLineaDetalle(2, libro1.precio);


console.log("=== BIBLIOTECA ===");
console.log("Autores:", autor1.nombre, ",", autor2.nombre);
console.log("Libros:", libro1.titulo, ",", libro2.titulo);
console.log("Capacidad disponible:", estanteria1.obtenerCapacidadDisponible());
console.log("Total factura:", factura1.calcularTotal());