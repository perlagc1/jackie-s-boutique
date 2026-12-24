// Carrito de compras de Jackie's Boutique

// ===== NEW PRODUCT COLLECTION =====
const newProductTranslations = {
    "unica-azul": {
        "es": {
            "name": "Unica Azul",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono azul marino con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Azul de piel genuina"
        },
        "en": {
            "name": "Unica Blue",
            "description": "Compact wallet made of 100% genuine leather in a navy blue shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Blue genuine leather wallet"
        }
    },
    "unica-cafe-claro": {
        "es": {
            "name": "Unica Cafe Claro",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono café claro con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Cafe Claro de piel genuina"
        },
        "en": {
            "name": "Unica Light Brown",
            "description": "Compact wallet made of 100% genuine leather in a light brown shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Light Brown genuine leather wallet"
        }
    },
    "unica-cafe": {
        "es": {
            "name": "Unica Cafe",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono café con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Cafe de piel genuina"
        },
        "en": {
            "name": "Unica Brown",
            "description": "Compact wallet made of 100% genuine leather in a brown shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Brown genuine leather wallet"
        }
    },
    "unica-gris-oscuro": {
        "es": {
            "name": "Unica Gris Oscuro",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono gris oscuro con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Gris Oscuro de piel genuina"
        },
        "en": {
            "name": "Unica Dark Gray",
            "description": "Compact wallet made of 100% genuine leather in a dark gray shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Dark Gray genuine leather wallet"
        }
    },
    "unica-madera": {
        "es": {
            "name": "Unica Madera",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono madera con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Madera de piel genuina"
        },
        "en": {
            "name": "Unica Wood Brown",
            "description": "Compact wallet made of 100% genuine leather in a wood brown shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Wood Brown genuine leather wallet"
        }
    },
    "unica-oscura": {
        "es": {
            "name": "Unica Oscura",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono oscuro con textura natural. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Oscura de piel genuina"
        },
        "en": {
            "name": "Unica Dark",
            "description": "Compact wallet made of 100% genuine leather in a dark shade with a natural texture. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Dark genuine leather wallet"
        }
    },
    "unica-roja": {
        "es": {
            "name": "Unica Roja",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono rojo con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Roja de piel genuina"
        },
        "en": {
            "name": "Unica Red",
            "description": "Compact wallet made of 100% genuine leather in a red shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Red genuine leather wallet"
        }
    },
    "unica-verde": {
        "es": {
            "name": "Unica Verde",
            "description": "Cartera compacta elaborada en 100% piel genuina, en tono verde con grabado floral. Cuenta con espacios para tarjetas, identificación y cierre dorado.",
            "alt": "Cartera Unica Verde de piel genuina"
        },
        "en": {
            "name": "Unica Green",
            "description": "Compact wallet made of 100% genuine leather in a green shade with floral embossing. Features card slots, an ID window and a gold-tone zipper.",
            "alt": "Unica Green genuine leather wallet"
        }
    },
    "monse-blanco-con-plata": {
        "es": {
            "name": "Monse Blanco con Plata",
            "description": "Bolsa de 100% piel genuina en blanco con detalles plateados y asas oscuras. Su diseño espacioso combina elegancia y versatilidad.",
            "alt": "Monse Blanco con Plata de piel genuina"
        },
        "en": {
            "name": "Monse White and Silver",
            "description": "100% genuine leather handbag in white with silver-tone details and dark handles. Its roomy design combines elegance and versatility.",
            "alt": "Monse White and Silver, genuine leather"
        }
    },
    "damiana-gris": {
        "es": {
            "name": "Damiana Gris",
            "description": "Bolsa de 100% piel genuina en tono gris, con asas y un diseño elegante y versátil para el uso diario.",
            "alt": "Damiana Gris de piel genuina"
        },
        "en": {
            "name": "Damiana Gray",
            "description": "100% genuine leather handbag in gray, with handles and an elegant, versatile design for everyday use.",
            "alt": "Damiana Gray, genuine leather"
        }
    },
    "lesly-chocolate": {
        "es": {
            "name": "Lesly Chocolate",
            "description": "Bolsa de 100% piel genuina en tono chocolate, con asas y una silueta suave y elegante.",
            "alt": "Lesly Chocolate de piel genuina"
        },
        "en": {
            "name": "Lesly Chocolate",
            "description": "100% genuine leather handbag in a chocolate brown shade, with handles and a soft, elegant silhouette.",
            "alt": "Lesly Chocolate, genuine leather"
        }
    },
    "lesly-beige": {
        "es": {
            "name": "Lesly Beige",
            "description": "Bolsa de 100% piel genuina en tono beige, con asas y una silueta suave y elegante.",
            "alt": "Lesly Beige de piel genuina"
        },
        "en": {
            "name": "Lesly Beige",
            "description": "100% genuine leather handbag in beige, with handles and a soft, elegant silhouette.",
            "alt": "Lesly Beige, genuine leather"
        }
    },
    "luz-verde-olivo": {
        "es": {
            "name": "Luz Verde Olivo",
            "description": "Bolsa de 100% piel genuina en verde olivo, con grabado floral, asa café, herrajes dorados y borla decorativa.",
            "alt": "Luz Verde Olivo de piel genuina"
        },
        "en": {
            "name": "Luz Olive Green",
            "description": "100% genuine leather handbag in olive green with floral embossing, a brown handle, gold-tone hardware and a decorative tassel.",
            "alt": "Luz Olive Green, genuine leather"
        }
    },
    "luz-ladrillo": {
        "es": {
            "name": "Luz Ladrillo",
            "description": "Bolsa de 100% piel genuina en tono ladrillo, con grabado floral y un diseño compacto y elegante.",
            "alt": "Luz Ladrillo de piel genuina"
        },
        "en": {
            "name": "Luz Brick Red",
            "description": "100% genuine leather handbag in a brick shade with floral embossing and a compact, elegant design.",
            "alt": "Luz Brick Red, genuine leather"
        }
    },
    "dalia-fuchsia": {
        "es": {
            "name": "Dalia Fuchsia",
            "description": "Bolsa de 100% piel genuina en tono fuchsia, con asas y un diseño moderno que aporta un toque vibrante.",
            "alt": "Dalia Fuchsia de piel genuina"
        },
        "en": {
            "name": "Dalia Fuchsia",
            "description": "100% genuine leather handbag in fuchsia, with handles and a modern design that adds a vibrant touch.",
            "alt": "Dalia Fuchsia, genuine leather"
        }
    },
    "esme-rosita": {
        "es": {
            "name": "Esme Rosita",
            "description": "Bolsa de 100% piel genuina en tono rosita, con silueta curva y asa corta. Un estilo delicado y versátil.",
            "alt": "Esme Rosita de piel genuina"
        },
        "en": {
            "name": "Esme Pink",
            "description": "100% genuine leather handbag in a soft pink shade with a curved silhouette and short handle. A delicate, versatile style.",
            "alt": "Esme Pink, genuine leather"
        }
    },
    "cartera-dafne-guinda": {
        "es": {
            "name": "Cartera Dafne Guinda",
            "description": "Cartera de 100% piel genuina en tono guinda, con grabado floral, asa corta, cierres dorados y espacios para tarjetas.",
            "alt": "Cartera Dafne Guinda de piel genuina"
        },
        "en": {
            "name": "Dafne Burgundy Wallet",
            "description": "100% genuine leather wallet in burgundy with floral embossing, a short handle, gold-tone zippers and card slots.",
            "alt": "Dafne Burgundy Wallet, genuine leather"
        }
    },
    "cartera-nicol-aqua-pelo": {
        "es": {
            "name": "Cartera Nicol Aqua Pelo",
            "description": "Cartera de 100% piel genuina en tono aqua con pelo de res y detalles dorados. Su diseño combina elegancia y funcionalidad.",
            "alt": "Cartera Nicol Aqua Pelo de piel genuina"
        },
        "en": {
            "name": "Nicol Aqua Hair-on Leather Wallet",
            "description": "100% genuine leather wallet in aqua with hair-on cowhide and gold-tone details. Its design combines elegance and functionality.",
            "alt": "Nicol Aqua Hair-on Leather Wallet, genuine leather"
        }
    },
    "cartera-nicol-roja-flother": {
        "es": {
            "name": "Cartera Nicol Roja Flother",
            "description": "Cartera de 100% piel genuina flother en tono rojo, con textura granulada y broche dorado.",
            "alt": "Cartera Nicol Roja Flother de piel genuina"
        },
        "en": {
            "name": "Nicol Red Pebbled Leather Wallet",
            "description": "100% genuine pebbled leather wallet in red with a textured finish and gold-tone clasp.",
            "alt": "Nicol Red Pebbled Leather Wallet, genuine leather"
        }
    },
    "cartera-nicol-blanca-pelo": {
        "es": {
            "name": "Cartera Nicol Blanca Pelo",
            "description": "Cartera de 100% piel genuina en tono blanco con pelo de res y detalles dorados. Un diseño distintivo y funcional.",
            "alt": "Cartera Nicol Blanca Pelo de piel genuina"
        },
        "en": {
            "name": "Nicol White Hair-on Leather Wallet",
            "description": "100% genuine leather wallet in white with hair-on cowhide and gold-tone details. A distinctive, functional design.",
            "alt": "Nicol White Hair-on Leather Wallet, genuine leather"
        }
    }
};

function nombreVisibleProductoNuevo(nombre, idioma = idiomaActual) {
    const item = Object.values(newProductTranslations).find(product => product.es.name === nombre);
    return item?.[idioma]?.name || nombre;
}

let carrito = [];
let metodoPagoSeleccionado = "";
const productosAgotados = [
    "Arely",
    "Sofi",
    "Arely Azul Marino",
    "Cloe Ladrillo",
    // Reserved for Texas; unavailable until released.
    "Unica Cafe Claro",
    "Unica Cafe",
    "Unica Madera"
];

// ===== CHRISTMAS EVE PROMOTION - 10% OFF =====

const descuentoPromocion = 0.10;

const inicioPromocion = new Date("2026-12-24T00:00:00-06:00");
const finPromocion = new Date("2026-12-25T00:00:00-06:00");
function promocionActiva() {
    const ahora = new Date();

    return ahora >= inicioPromocion && ahora < finPromocion;
}

function calcularPrecioPromocion(precio) {
    if (promocionActiva()) {
        return Math.round(precio * (1 - descuentoPromocion) * 100) / 100;
    }

    return precio;
}

// ===== DISPLAY PROMOTIONAL PRICES =====

function mostrarPreciosPromocion() {
    document.querySelectorAll(".productos article").forEach(articulo => {

        // Skip hidden and sold-out products
        if (articulo.hidden || getComputedStyle(articulo).display === "none") {
            return;
        }

        const boton = articulo.querySelector(
            'button[onclick*="agregarAlCarrito"]'
        );

        const precioElemento = articulo.querySelector("p > strong");

        if (!boton || boton.disabled || !precioElemento) {
            return;
        }

        // Preserve the original product price
        if (!precioElemento.dataset.precioOriginal) {
            precioElemento.dataset.precioOriginal =
                precioElemento.textContent.replace("$", "").trim();
        }

        const precioOriginal = Number(
            precioElemento.dataset.precioOriginal
        );

        if (!Number.isFinite(precioOriginal)) {
            return;
        }

        if (promocionActiva()) {
            const precioNuevo = calcularPrecioPromocion(precioOriginal);

            precioElemento.innerHTML = `
                <del style="color: #888;">
                    $${precioOriginal.toFixed(2)}
                </del>
                <span style="color: #B22222; font-size: 1.2em;">
                    $${precioNuevo.toFixed(2)}
                </span>
                <span style="color: #B22222;">
                    (${idiomaActual === "en" ? "10% OFF" : "10% de descuento"})
                </span>
            `;
        } else {
            precioElemento.textContent = "$" + precioOriginal.toFixed(2);
        }
    });
}

function agregarAlCarrito(nombre, precio) {

    if (productosAgotados.includes(nombre)) {
        mostrarNotificacion(
    idiomaActual === "en"
        ? "⚠ " + nombreVisibleProductoNuevo(nombre) + " is sold out."
        : "⚠ " + nombreVisibleProductoNuevo(nombre) + " está agotado."
);
        return;
    }

    const productoExiste = carrito.find(
        producto => producto.nombre === nombre
    );

    if (productoExiste) {
        mostrarNotificacion(
    idiomaActual === "en"
        ? "⚠ " + nombreVisibleProductoNuevo(nombre) + " is already in your cart."
        : "⚠ " + nombreVisibleProductoNuevo(nombre) + " ya está en tu carrito."
);
        return;
    }

    carrito.push({
        nombre: nombre,
        precio: precio
    });
    actualizarCarrito();

    mostrarNotificacion(
    idiomaActual === "en"
        ? "✓ " + nombreVisibleProductoNuevo(nombre) + " was added to your cart."
        : "✓ " + nombreVisibleProductoNuevo(nombre) + " fue agregada a tu carrito."
);

    console.log("Producto agregado:", nombre);
    console.log("Carrito:", carrito);

}
// ===== SALES TAX - JACKIE'S BOUTIQUE =====

function calcularImpuestoLexington(subtotal) {
    const tasaImpuesto = 0.07;
    return Math.round(subtotal * tasaImpuesto * 100) / 100;
}
function actualizarCarrito() {
    const contadorCarrito = document.getElementById("contador-carrito");
    const listaCarrito = document.getElementById("lista-carrito");
    const totalCarrito = document.getElementById("total-carrito");
    contadorCarrito.textContent = carrito.length;

    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
    listaCarrito.innerHTML = idiomaActual === "en"
        ? "<p>Your cart is empty.</p>"
        : "<p>Tu carrito está vacío.</p>";

    // Reset the empty cart
    totalCarrito.textContent = "0.00";

    document.getElementById("etiqueta-total").textContent = "Total:";
    document.getElementById("costo-envio").textContent = "";
    document.getElementById("impuesto-carrito").textContent = "";
    document.getElementById("aviso-impuesto").textContent = "";
    document.getElementById("checkout").style.display = "none";

    return;
}

    let total = 0;

   carrito.forEach(producto => {
    const item = document.createElement("li");

    item.textContent = nombreVisibleProductoNuevo(producto.nombre) + " — $" + calcularPrecioPromocion(producto.precio).toFixed(2) + " ";
      const botonQuitar = document.createElement("button");
    
botonQuitar.textContent = idiomaActual === "en" ? "Remove" : "Quitar";
    botonQuitar.onclick = function() {
        quitarDelCarrito(producto.nombre);
    };

    item.appendChild(botonQuitar);
    listaCarrito.appendChild(item);

    total += calcularPrecioPromocion(producto.precio);
});

    
const envio = calcularEnvio();
const mensajeImpuesto = document.getElementById("impuesto-carrito");

const codigoPostal = document.getElementById("zip-code")?.value.trim() || "";

// Impuesto pendiente de confirmar según el destino de entrega
const tipoEntrega = document.getElementById("tipo-entrega").value;

const impuesto =
  tipoEntrega === "local" && codigoPostal === "68850"
    ? calcularImpuestoLexington(total)
    : 0;
if (mensajeImpuesto) {
  mensajeImpuesto.style.display = "block";

  if (tipoEntrega === "local" && codigoPostal === "68850") {
    mensajeImpuesto.textContent = idiomaActual === "en"
      ? "Sales tax: $" + impuesto.toFixed(2)
      : "Impuesto de venta: $" + impuesto.toFixed(2);
  } else {
    mensajeImpuesto.textContent = idiomaActual === "en"
      ? "Sales tax: Pending confirmation"
      : "Impuesto de venta: Pendiente de confirmar";
  }
}
const avisoImpuesto = document.getElementById("aviso-impuesto");

if (avisoImpuesto) {
    const entregaLocal =
        tipoEntrega === "local" && codigoPostal === "68850";

    avisoImpuesto.textContent = entregaLocal && envio !== null
        ? (idiomaActual === "en"
            ? "Sales tax is included in the total."
            : "El impuesto de venta está incluido en el total.")
        : (idiomaActual === "en"
            ? "Sales tax will be confirmed before payment."
            : "El impuesto de venta se confirmará antes de realizar el pago.");
}
// Update the cart total label based on tax status
const etiquetaTotal = document.getElementById("etiqueta-total");

if (etiquetaTotal) {
    const impuestoIncluido =
        tipoEntrega === "local" &&
        codigoPostal === "68850" &&
        envio !== null;

    etiquetaTotal.textContent = impuestoIncluido
        ? "Total:"
        : (idiomaActual === "en"
            ? "Total before tax:"
            : "Total antes de impuestos:");
}
if (envio === null) {
    totalCarrito.textContent = total.toFixed(2) +
        (idiomaActual === "en"
            ? " + shipping pending"
            : " + envío pendiente");
} else {
    totalCarrito.textContent = (total + envio + impuesto).toFixed(2);
}

// Keep the checkout total synchronized with the cart
const checkout = document.getElementById("checkout");
const checkoutTotal = document.getElementById("checkout-total");

if (checkout.style.display === "block") {
    checkoutTotal.textContent = envio === null
        ? (idiomaActual === "en"
            ? "Shipping pending"
            : "Envío pendiente")
        : "$" + (total + envio + impuesto).toFixed(2);
}

}

function calcularEnvio() {
  const zip = document.getElementById("zip-code").value.trim();
  const costoEnvio = document.getElementById("costo-envio");
const ingles = idiomaActual === "en";
const tipoEntrega = document.getElementById("tipo-entrega").value;

  if (!/^\d{5}$/.test(zip)) {
    costoEnvio.textContent = ingles
  ? "Please enter a valid 5-digit ZIP Code."
  : "Ingresa un ZIP Code válido de 5 dígitos.";
    return null;
  }
    if (!tipoEntrega) {
  costoEnvio.textContent = ingles
    ? "Please select a delivery type."
    : "Selecciona un tipo de entrega.";
  return null;
}

if (tipoEntrega === "local" && zip !== "68850") {
  costoEnvio.textContent = ingles
    ? "Local delivery is only available in Lexington."
    : "La entrega local solo está disponible en Lexington.";
  return null;
}

  if (tipoEntrega === "local" && zip === "68850") {
   
costoEnvio.textContent = ingles
  ? "FREE local delivery"
  : "Entrega local GRATIS";
    return 0;
  }

  
costoEnvio.textContent = ingles
  ? "USPS Shipping: $10.00"
  : "Envío USPS: $10.00";
  return 10;
}

document.getElementById("tipo-entrega").addEventListener("change", function() {
    actualizarCarrito();
});

document.getElementById("zip-code").addEventListener("input", function () {
    actualizarCarrito();
});


function quitarDelCarrito(nombre) {
    carrito = carrito.filter(
        producto => producto.nombre !== nombre
    );

    actualizarCarrito();
}
function mostrarCarrito() {
    const carritoSeccion = document.getElementById("carrito");

    if (carritoSeccion.style.display === "none") {
        carritoSeccion.style.display = "block";
    } else {
        carritoSeccion.style.display = "none";
    }
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.getElementById("notificacion-carrito");

    notificacion.textContent = mensaje;
    notificacion.classList.add("mostrar");

    setTimeout(function() {
        notificacion.classList.remove("mostrar");
    }, 2500);
}

function finalizarCompra() {

    if (carrito.length === 0) {
        mostrarNotificacion(
    idiomaActual === "en"
        ? "⚠ Your cart is empty."
        : "⚠ Tu carrito está vacío."
);
        return;
    }

const envio = calcularEnvio();

if (envio === null) {
  
mostrarNotificacion(
  idiomaActual === "en"
    ? "⚠ Please enter a valid ZIP Code before continuing."
    : "⚠ Ingresa un ZIP Code válido antes de continuar."
);
  document.getElementById("zip-code").focus();
  return;
}

    const checkout = document.getElementById("checkout");
    const checkoutTotal = document.getElementById("checkout-total");
    let total = 0;

    carrito.forEach(producto => {
        total += calcularPrecioPromocion(producto.precio);
    });

    // Calculate sales tax for local delivery
const zipCheckout = document.getElementById("zip-code").value.trim();
const tipoEntregaCheckout = document.getElementById("tipo-entrega").value;

const impuestoCheckout =
    tipoEntregaCheckout === "local" && zipCheckout === "68850"
        ? calcularImpuestoLexington(total)
        : 0;
    checkoutTotal.textContent = "$" + (total + envio + impuestoCheckout).toFixed(2);
    checkout.style.display = "block";

mostrarNotificacion(
  idiomaActual === "en"
    ? "✓ Your order is ready to continue."
    : "✓ Tu pedido está listo para continuar."
);
}

function mostrarPago(metodo) {
metodoPagoSeleccionado = metodo;

    const instrucciones = document.getElementById("instrucciones-pago");

    
if (metodo === "Zelle") {
    if (idiomaActual === "en") {
        instrucciones.innerHTML = `
            <h4>Pay with Zelle</h4>
            <p>Send your payment through Zelle to the following phone number:</p>
            <p><strong>308-746-0339</strong></p>
            <p>Please wait for our confirmation before sending your payment.</p>
        `;
    } else {
        instrucciones.innerHTML = `
            <h4>Pago con Zelle</h4>
            <p>Envía tu pago por Zelle al siguiente número:</p>
            <p><strong>308-746-0339</strong></p>
            <p>Por favor, espera nuestra confirmación antes de realizar tu pago.</p>
        `;
    }

    instrucciones.style.display = "block";
}

if (metodo === "Venmo") {
    if (idiomaActual === "en") {
        instrucciones.innerHTML = `
            <h4>Pay with Venmo</h4>
            <p>Send your payment through Venmo to the following username:</p>
            <p><strong>@Perla-GarciaCavazos</strong></p>
            <p><a href="https://venmo.com/u/Perla-GarciaCavazos" target="_blank" rel="noopener noreferrer">Open Perla's Venmo profile</a></p>
            <p>Please wait for our confirmation before sending your payment.</p>
        `;
    } else {
        instrucciones.innerHTML = `
            <h4>Pago con Venmo</h4>
            <p>Envía tu pago por Venmo al siguiente usuario:</p>
            <p><strong>@Perla-GarciaCavazos</strong></p>
            <p><a href="https://venmo.com/u/Perla-GarciaCavazos" target="_blank" rel="noopener noreferrer">Abrir el perfil de Venmo de Perla</a></p>
            <p>Por favor, espera nuestra confirmación antes de realizar tu pago.</p>
        `;
    }

    instrucciones.style.display = "block";
}

if (metodo === "Cash App") {
    if (idiomaActual === "en") {
        instrucciones.innerHTML = `
            <h4>Pay with Cash App</h4>
            <p>Send your payment through Cash App to the following $Cashtag:</p>
            <p><strong>$perlagc1</strong></p>
            <p><a href="https://cash.app/$perlagc1" target="_blank" rel="noopener noreferrer">Open Perla's Cash App profile</a></p>
            <p>Please wait for our confirmation before sending your payment.</p>
        `;
    } else {
        instrucciones.innerHTML = `
            <h4>Pago con Cash App</h4>
            <p>Envía tu pago por Cash App al siguiente $Cashtag:</p>
            <p><strong>$perlagc1</strong></p>
            <p><a href="https://cash.app/$perlagc1" target="_blank" rel="noopener noreferrer">Abrir el perfil de Cash App de Perla</a></p>
            <p>Por favor, espera nuestra confirmación antes de realizar tu pago.</p>
        `;
    }

    instrucciones.style.display = "block";
}
// Order confirmation instructions
instrucciones.innerHTML += idiomaActual === "en"
    ? `<p><strong>Please send your order by text or email to confirm availability and your final total.</strong></p>`
    : `<p><strong>Por favor, envía tu pedido por mensaje de texto o correo electrónico para confirmar la disponibilidad y el total final.</strong></p>`;

instrucciones.style.display = "block";

const botonConfirmar = document.getElementById("confirmar-pedido");
botonConfirmar.style.display = "inline-block";

    
mostrarNotificacion(
  idiomaActual === "en"
    ? "✓ You selected " + metodo + " as your payment method."
    : "✓ Seleccionaste " + metodo + " como método de pago."
);
}

function confirmarPedido(tipo) {

    if (carrito.length === 0) {
        mostrarNotificacion(
            idiomaActual === "en"
                ? "⚠ Your cart is empty."
                : "⚠ Tu carrito está vacío."
        );
        return;
    }
    const productoAgotado = carrito.find(producto =>
    productosAgotados.includes(producto.nombre)
);

if (productoAgotado) {
    mostrarNotificacion(
    idiomaActual === "en"
        ? "⚠ " + productoAgotado.nombre + " is sold out. Remove it from your cart to continue."
        : "⚠ " + productoAgotado.nombre + " está agotado. Elimínalo del carrito para continuar."
);
    return;
}

    let total = 0;

carrito.forEach(producto => {
    total += calcularPrecioPromocion(producto.precio);
});

const envio = calcularEnvio();

if (envio === null) {
  mostrarNotificacion(
    idiomaActual === "en"
        ? "⚠ Please enter a valid ZIP Code."
        : "⚠ Ingresa un ZIP Code válido."
);
  return;
}

const zip = document.getElementById("zip-code").value.trim();
// Impuesto pendiente de confirmar según el destino
const tipoEntrega = document.getElementById("tipo-entrega").value;

const entregaLocal = tipoEntrega === "local" && zip === "68850";

const impuestoPedido = entregaLocal
    ? calcularImpuestoLexington(total)
    : 0;
const totalFinal = total + envio + impuestoPedido;

let resumenProductos = "";

carrito.forEach(producto => {
    resumenProductos += producto.nombre + " — $" + calcularPrecioPromocion(producto.precio).toFixed(2) + "\n";
});



const resumenPedido =
  (idiomaActual === "en"
    ? "Jackie's Boutique Order\n\n"
    : "Pedido de Jackie's Boutique\n\n") +
  resumenProductos +
  "\nZIP Code: " + zip +
  (idiomaActual === "en"
    ? (envio === 0
        ? "\nFree local delivery: $"
        : "\nUSPS Shipping: $")
    : (envio === 0
        ? "\nEntrega local GRATIS: $"
        : "\nEnvío USPS: $")) + envio.toFixed(2) +
        (entregaLocal
    ? "\nTotal: $" + totalFinal.toFixed(2)
    : (idiomaActual === "en"
        ? "\nTotal before tax: $"
        : "\nTotal antes de impuestos: $") + totalFinal.toFixed(2)) +
(entregaLocal
    ? (idiomaActual === "en"
        ? "\nSales tax included: $"
        : "\nImpuesto de venta incluido: $") + impuestoPedido.toFixed(2)
    : (idiomaActual === "en"
    ? "\nSales tax: Pending confirmation"
    : "\nImpuesto de venta: Pendiente de confirmar")) +
  (idiomaActual === "en"
    ? "\nPayment method: "
    : "\nMétodo de pago: ") + metodoPagoSeleccionado +
(idiomaActual === "en"
    ? "\n\nImportant: Please wait until we confirm availability and your final total before sending your payment."
    : "\n\nImportante: Por favor, espera a que confirmemos la disponibilidad y el total final antes de realizar tu pago.");

    const mensaje = encodeURIComponent(resumenPedido);

if (tipo === "sms") {
    window.location.href = "sms:13087460339?body=" + mensaje;
}

if (tipo === "email") {
    
const asunto = encodeURIComponent(
  idiomaActual === "en"
    ? "Jackie's Boutique Order"
    : "Pedido de Jackie's Boutique"
);

    window.location.href =
        "mailto:jackiesboutique.ne@outlook.com?subject=" +
        asunto +
        "&body=" +
        mensaje;
}
}


/* ===== IDIOMAS DE JACKIE'S BOUTIQUE ===== */

let idiomaActual = "es";

function cambiarIdioma(idioma) {
    idiomaActual = idioma;
actualizarCarrito();
mostrarPreciosPromocion();
mostrarBannerPromocion();

    // Cambiar idioma del documento
    document.documentElement.lang = idioma;

    // Translate new product cards without changing stable cart identifiers.
    document.querySelectorAll("[data-unica], [data-new-product]").forEach(articulo => {
        const key = articulo.dataset.unica || articulo.dataset.newProduct;
        const translation = newProductTranslations[key]?.[idioma];
        if (!translation) return;
        articulo.querySelector("h3").textContent = translation.name;
        articulo.querySelector("p").textContent = translation.description;
        articulo.querySelector("img").alt = translation.alt;
    });

    
    // Translate Our Blessings section
    const bendicionesTitulo = document.getElementById("bendiciones-titulo");
    const bendicionesMensaje = document.getElementById("bendiciones-mensaje");

    if (bendicionesTitulo && bendicionesMensaje) {
        if (idioma === "en") {
            bendicionesTitulo.textContent = "Our Blessings";
            bendicionesMensaje.textContent =
                "Every blessing God gives us is an opportunity to share love, joy, and gratitude. Thank you for being part of our story and supporting Jackie's Boutique.";
        } else {
            bendicionesTitulo.textContent = "Nuestras Bendiciones";
            bendicionesMensaje.textContent =
                "Cada bendición que Dios nos regala es una oportunidad para compartir amor, alegría y gratitud. Gracias por ser parte de nuestra historia y por apoyar a Jackie's Boutique.";
        }
    }

    // Traducción de la descripción de Arely
const descripcionArely = document.querySelector(".descripcion-arely");

if (descripcionArely) {
    if (idioma === "en") {
        descripcionArely.textContent =
            "An elegant design crafted from 100% genuine leather, " +
            "featuring handcrafted details that highlight its unique " +
            "and sophisticated style.";
    } else {
        descripcionArely.textContent =
            "Un diseño elegante elaborado en 100% piel, " +
            "con detalles artesanales que resaltan su estilo " +
            "único y sofisticado.";
    }
    }

    
  // Traducciones de las tres Arely nuevas
  const traduccionesArely = {
    "Arely Dorada": {
      es: "Bolsa de piel 100% genuina con elegantes detalles artesanales en tono dorado.",
      en: "A 100% genuine leather handbag with elegant handcrafted details in a golden tone."
    },
    "Arely Azul Marino": {
      es: "Bolsa de piel 100% genuina en elegante tono azul marino, con detalles artesanales que resaltan su estilo.",
      en: "A 100% genuine leather handbag in an elegant navy blue shade, featuring handcrafted details."
    },
    "Arely Oscura": {
      es: "Bolsa de piel 100% genuina en tono oscuro, con detalles artesanales que le dan un estilo elegante y sofisticado.",
      en: "A 100% genuine leather handbag in a dark shade, featuring handcrafted details for an elegant, sophisticated look."
    },
    "Arely Oscura de Broche": {
    es: "Bolsa elaborada en 100% piel genuina, " +
        "en tono oscuro con grabado floral " +
        "y broche metálico en tono dorado. " +
        "Su diseño elegante y artesanal es ideal " +
        "para cualquier ocasión.",

    en: "Handbag made of 100% genuine leather " +
        "in a dark shade with floral embossing " +
        "and a gold-tone metal clasp. " +
        "Its elegant handcrafted design is ideal " +
        "for any occasion."
}
  };

  document.querySelectorAll(".productos article").forEach(articulo => {
    const nombre = articulo.querySelector("h3")?.textContent.trim();
    const traduccion = traduccionesArely[nombre];

    if (traduccion) {
      const descripcion = articulo.querySelector("p");
      if (descripcion) {
        descripcion.textContent = traduccion[idioma];
      }
    }
  });

 // Traducción de Keli azul
const descripcionKeliAzul = document.querySelector(".descripcion-keli-azul");

if (descripcionKeliAzul) {
    if (idioma === "en") {
        descripcionKeliAzul.textContent =
            "Compact, elegant, and made from 100% genuine leather. " +
            "Perfect for carrying your essentials in style.";
    } else {
        descripcionKeliAzul.textContent =
            "Compacta, elegante y elaborada en 100% piel. " +
            "Perfecta para llevar lo esencial con estilo.";
    }
}

// Traducción de Keli rosa
const descripcionKeliRosa = document.querySelector(".descripcion-keli-rosa");

if (descripcionKeliRosa) {
    if (idioma === "en") {
        descripcionKeliRosa.textContent =
            "Small, feminine, and full of personality. " +
            "Made from 100% genuine leather with a standout design.";
    } else {
        descripcionKeliRosa.textContent =
            "Pequeña, femenina y llena de personalidad. " +
            "Elaborada en 100% piel con un diseño que destaca.";
    }
    }

    // Traducción de Perla
const descripcionPerla = document.querySelector(".descripcion-perla");

if (descripcionPerla) {
    if (idioma === "en") {
        descripcionPerla.textContent =
            "A striking and elegant design made from 100% genuine leather. " +
            "Its jade green color adds personality and distinction.";
    } else {
        descripcionPerla.textContent =
            "Un diseño llamativo y elegante en 100% piel. " +
            "Su tono verde jade aporta personalidad y distinción.";
    }
}

// Traducción de Juli
const descripcionJuli = document.querySelector(".descripcion-juli");

if (descripcionJuli) {
    if (idioma === "en") {
        descripcionJuli.textContent =
            "A charming piece made from 100% genuine leather, " +
            "featuring golden details that highlight its feminine style.";
    } else {
        descripcionJuli.textContent =
            "Una pieza encantadora elaborada en 100% piel, " +
            "con detalles dorados que resaltan su estilo femenino.";
    }
}

// Traducción de Dafne
const descripcionDafne = document.querySelector(".descripcion-dafne");

if (descripcionDafne) {
    if (idioma === "en") {
        descripcionDafne.textContent =
            "An elegant design crafted from 100% genuine leather, " +
            "featuring a beautiful cowhide detail that gives it " +
            "a unique and sophisticated style.";
    } else {
        descripcionDafne.textContent =
            "Un diseño elegante elaborado en 100% piel, " +
            "con un hermoso detalle de pelo de res que le da " +
            "un estilo único y sofisticado.";
    }
}

// Traducción de Michel
const descripcionMichel = document.querySelector(".descripcion-michel");

if (descripcionMichel) {
    if (idioma === "en") {
        descripcionMichel.textContent =
            "A 100% genuine leather handbag with a beautiful pink color " +
            "and golden details that give it a special and elegant touch.";
    } else {
        descripcionMichel.textContent =
            "Una cartera de 100% piel con un hermoso color " +
            "rosa y detalles dorados que le dan un toque " +
            "especial y elegante.";
    }
}

// Traducción de Sofi
const descripcionSofi = document.querySelector(".descripcion-sofi");

if (descripcionSofi) {
    if (idioma === "en") {
        descripcionSofi.textContent =
            "A classic and elegant design made from 100% genuine leather, " +
            "with a versatile style perfect for any occasion.";
    } else {
        descripcionSofi.textContent =
            "Un diseño clásico y elegante elaborado en 100% piel, " +
            "con un estilo versátil ideal para cualquier ocasión.";
    }
}

// Traducción de Grecia
const descripcionGrecia = document.querySelector(".descripcion-grecia");

if (descripcionGrecia) {
    if (idioma === "en") {
        descripcionGrecia.textContent =
            "A handcrafted design made from 100% genuine leather, " +
            "featuring elegant floral details that highlight " +
            "its unique and sophisticated style.";
    } else {
        descripcionGrecia.textContent =
            "Un diseño artesanal elaborado en 100% piel, " +
            "con elegantes detalles florales que resaltan " +
            "su estilo único y sofisticado.";
    }
}

// Traducción de Cloe Turquesa
const descripcionCloe = document.querySelector(".descripcion-cloe");

if (descripcionCloe) {
    if (idioma === "en") {
        descripcionCloe.textContent =
            "A handcrafted handbag made from 100% genuine leather, " +
            "featuring a beautiful floral design and a turquoise " +
            "color that highlights its unique style.";
    } else {
        descripcionCloe.textContent =
            "Una cartera artesanal elaborada en 100% piel, " +
            "con un hermoso diseño floral y un tono turquesa " +
            "que resalta su estilo único.";
    }
}

// Traducción de Cloe Chocolate
const descripcionCloeChocolate = document.querySelector(".descripcion-cloe-chocolate");

if (descripcionCloeChocolate) {
    if (idioma === "en") {
        descripcionCloeChocolate.textContent =
            "A handcrafted handbag made from 100% genuine leather, " +
            "featuring an elegant chocolate color and floral details " +
            "that highlight its classic and sophisticated style.";
    } else {
        descripcionCloeChocolate.textContent =
            "Una cartera artesanal elaborada en 100% piel, " +
            "con un elegante tono chocolate y detalles florales " +
            "que resaltan su estilo clásico y sofisticado.";
    }
}

// Traducción de Cloe Gris
const descripcionCloeGris = document.querySelector(".descripcion-cloe-gris");

if (descripcionCloeGris) {
    if (idioma === "en") {
        descripcionCloeGris.textContent =
            "A handcrafted handbag made from 100% genuine leather, " +
            "featuring an elegant gray color and floral details " +
            "that give it a modern and sophisticated style.";
    } else {
        descripcionCloeGris.textContent =
            "Una cartera artesanal elaborada en 100% piel, " +
            "con un elegante tono gris y detalles florales " +
            "que le dan un estilo moderno y sofisticado.";
    }
}

// Translation for Cloe Ladrillo
const descripcionCloeLadrillo = document.querySelector(
    ".descripcion-cloe-ladrillo"
);

if (descripcionCloeLadrillo) {
    if (idioma === "en") {
        descripcionCloeLadrillo.textContent =
            "Handbag made of 100% genuine leather " +
            "in a brick-red shade with floral embossing " +
            "and a gold-tone metal clasp. " +
            "Compact, elegant, and handcrafted design, " +
            "ideal for any occasion.";
    } else {
        descripcionCloeLadrillo.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono ladrillo con grabado floral " +
            "y broche metálico dorado. " +
            "Diseño compacto, elegante y artesanal, " +
            "ideal para cualquier ocasión.";
    }
}

// Traducción de Keli Grande
const descripcionKeliGrande = document.querySelector(".descripcion-keli-grande");

if (descripcionKeliGrande) {
    if (idioma === "en") {
        descripcionKeliGrande.textContent =
            "A spacious and elegant handbag made from 100% genuine leather, " +
            "featuring a beautiful chocolate brown color and a " +
            "classic, sophisticated design.";
    } else {
        descripcionKeliGrande.textContent =
            "Una bolsa amplia y elegante elaborada en 100% piel, " +
            "con un hermoso tono café chocolate y un diseño " +
            "clásico y sofisticado.";
    }
}

// Traducción de Jackie
const descripcionJackie = document.querySelector(".descripcion-jackie");

if (descripcionJackie) {
    if (idioma === "en") {
        descripcionJackie.textContent =
            "A feminine and elegant handbag made from 100% genuine leather, " +
            "featuring a beautiful pink color and details that give it " +
            "a modern and sophisticated style.";
    } else {
        descripcionJackie.textContent =
            "Una bolsa femenina y elegante elaborada en 100% piel, " +
            "con un hermoso tono rosa y detalles que le dan " +
            "un estilo moderno y sofisticado.";
    }
}

// Traducción de Dania
const descripcionDania = document.querySelector(".descripcion-dania");

if (descripcionDania) {
    if (idioma === "en") {
        descripcionDania.textContent =
            "An elegant handbag made from 100% genuine leather, " +
            "featuring a beautiful floral design and brown-toned details " +
            "that highlight its unique and sophisticated style.";
    } else {
        descripcionDania.textContent =
            "Una bolsa elegante elaborada en 100% piel, " +
            "con un hermoso diseño floral y detalles en tono café " +
            "que resaltan su estilo único y sofisticado.";
    }
}

// Traducción de Sobre
const descripcionSobre = document.querySelector(".descripcion-sobre");

if (descripcionSobre) {
    if (idioma === "en") {
        descripcionSobre.textContent =
            "A handcrafted handbag made from 100% genuine leather, " +
            "featuring embossed cowhide hair details and fringe " +
            "that give it a unique and authentic style.";
    } else {
        descripcionSobre.textContent =
            "Una bolsa artesanal elaborada en 100% piel, " +
            "con detalle de pelo de res, grabado floral " +
            "y flecos que le dan un estilo único y auténtico.";
    }
}

// Traducción de Luna
const descripcionLuna = document.querySelector(".descripcion-luna");

if (descripcionLuna) {
    if (idioma === "en") {
        descripcionLuna.textContent =
            "An elegant handbag made from 100% genuine leather, " +
            "featuring beautiful embossed floral details and a warm " +
            "brown color that give it an artisanal and sophisticated style.";
    } else {
        descripcionLuna.textContent =
            "Una bolsa elegante elaborada en 100% piel, " +
            "con un hermoso grabado floral y un cálido tono café " +
            "que le dan un estilo artesanal y sofisticado.";
    }
}

// Traducción de Diana Grande
const descripcionDianaGrande = document.querySelector(".descripcion-diana-grande");

if (descripcionDianaGrande) {
    if (idioma === "en") {
        descripcionDianaGrande.textContent =
            "A spacious and elegant handbag made from 100% genuine leather, " +
            "featuring beautiful embossed floral patterns and handcrafted " +
            "details that highlight its classic and sophisticated style.";
    } else {
        descripcionDianaGrande.textContent =
            "Una bolsa amplia y elegante elaborada en 100% piel, " +
            "con un hermoso grabado floral y detalles artesanales " +
            "que resaltan su estilo clásico y sofisticado.";
    }
}

// Traducción de Isabel
const descripcionIsabel = document.querySelector(".descripcion-isabel");

if (descripcionIsabel) {
    if (idioma === "en") {
        descripcionIsabel.textContent =
            "An elegant and versatile handbag made from 100% genuine leather, " +
            "featuring a beautiful neutral color and handcrafted details " +
            "that give it a classic and sophisticated style.";
    } else {
        descripcionIsabel.textContent =
            "Una bolsa elegante y versátil elaborada en 100% piel, " +
            "con un hermoso tono neutro y detalles artesanales " +
            "que le dan un estilo clásico y sofisticado.";
    }
}

// Traducción de Bolsa Vaqueta
const descripcionBolsaVaqueta = document.querySelector(
  ".descripcion-bolsa-vaqueta"
);

if (descripcionBolsaVaqueta) {
  if (idioma === "en") {
    descripcionBolsaVaqueta.textContent =
      "Genuine leather handbag in a beautiful pink shade, " +
      "featuring gold-tone details and an elegant design.";
  } else {
    descripcionBolsaVaqueta.textContent =
      "Bolsa de piel genuina en tono rosa, " +
      "con detalles dorados y diseño elegante.";
  }
}

// Traducción de Briana Oscura
const descripcionBrianaOscura = document.querySelector(
  ".descripcion-briana-oscura"
);

if (descripcionBrianaOscura) {
  if (idioma === "en") {
    descripcionBrianaOscura.textContent =
      "Genuine leather handbag in a dark shade, " +
      "featuring an elegant design and handcrafted details.";
  } else {
    descripcionBrianaOscura.textContent =
      "Bolsa de piel genuina en tono oscuro, " +
      "con un diseño elegante y detalles artesanales.";
  }
}

// Traducción de Fernanda Oscura
const descripcionFernandaOscura = document.querySelector(
  ".descripcion-fernanda-oscura"
);

if (descripcionFernandaOscura) {
  if (idioma === "en") {
    descripcionFernandaOscura.textContent =
      "Genuine leather handbag in black, " +
      "featuring floral embossed patterns and elegant details.";
  } else {
    descripcionFernandaOscura.textContent =
      "Bolsa de piel genuina en tono negro, " +
      "con grabados florales y detalles elegantes.";
  }
}

// Traducción de Lucia
const descripcionLucia = document.querySelector(
  ".descripcion-lucia"
);

if (descripcionLucia) {
  if (idioma === "en") {
    descripcionLucia.textContent =
      "Genuine leather handbag with an elegant " +
      "and versatile design, perfect for any occasion.";
  } else {
    descripcionLucia.textContent =
      "Bolsa de piel genuina con un diseño elegante " +
      "y versátil para cualquier ocasión.";
  }
}

// Traducción de Paloma Azul Mezclilla
const descripcionPalomaAzulMezclilla = document.querySelector(
  ".descripcion-paloma-azul-mezclilla"
);

if (descripcionPalomaAzulMezclilla) {
  if (idioma === "en") {
    descripcionPalomaAzulMezclilla.textContent =
      "Genuine leather handbag in a denim-blue shade, " +
      "featuring an elegant and versatile design.";
  } else {
    descripcionPalomaAzulMezclilla.textContent =
      "Bolsa de piel genuina en tono azul mezclilla, " +
      "con un diseño elegante y versátil.";
  }
}

// Translation for Paloma Oscura
const descripcionPalomaOscura = document.querySelector(
    ".descripcion-paloma-oscura"
);

if (descripcionPalomaOscura) {
    if (idioma === "en") {
        descripcionPalomaOscura.textContent =
            "Handbag made of 100% genuine leather " +
            "in a dark shade with floral embossing, " +
            "gold-tone hardware, and an elegant handcrafted design.";
    } else {
        descripcionPalomaOscura.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono oscuro con grabado floral, " +
            "herrajes dorados y un elegante diseño artesanal.";
    }
}

// Translation for Carteron Dafne Gris
const descripcionDafneGris = document.querySelector(
    ".descripcion-dafne-gris"
);

if (descripcionDafneGris) {
    if (idioma === "en") {
        descripcionDafneGris.textContent =
            "Large wallet made of 100% genuine leather " +
            "in a gray shade with floral embossing, " +
            "double zipper closure, and gold-tone hardware.";
    } else {
        descripcionDafneGris.textContent =
            "Carterón elaborado en 100% piel genuina, " +
            "en tono gris con grabado floral, " +
            "doble cierre y herrajes dorados.";
    }
}

// Translation for Paulet Guinda
const descripcionPauletGuinda = document.querySelector(
    ".descripcion-paulet-guinda"
);

if (descripcionPauletGuinda) {
    if (idioma === "en") {
        descripcionPauletGuinda.textContent =
            "Handbag made of 100% genuine leather " +
            "in a burgundy shade, with a gold-tone zipper " +
            "and a spacious, elegant, and modern design.";
    } else {
        descripcionPauletGuinda.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono guinda, con cierre dorado y " +
            "un diseño amplio, elegante y moderno.";
    }
}

// Translation for Paulet Oscura
const descripcionPauletOscura = document.querySelector(
    ".descripcion-paulet-oscura"
);

if (descripcionPauletOscura) {
    if (idioma === "en") {
        descripcionPauletOscura.textContent =
            "Handbag made of 100% genuine leather " +
            "in a dark shade, with gold-tone hardware " +
            "and a spacious, elegant, and versatile design.";
    } else {
        descripcionPauletOscura.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono oscuro, con herrajes dorados " +
            "y un diseño amplio, elegante y versátil.";
    }
}

// Translation for Isabel Oscura
const descripcionIsabelOscura = document.querySelector(
    ".descripcion-isabel-oscura"
);

if (descripcionIsabelOscura) {
    if (idioma === "en") {
        descripcionIsabelOscura.textContent =
            "Handbag made of 100% genuine leather " +
            "in a dark shade with floral embossing, " +
            "gold-tone hardware, and a decorative tassel.";
    } else {
        descripcionIsabelOscura.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono oscuro con grabado floral, " +
            "herrajes dorados y borla decorativa.";
    }
}

// Translation for Isabel Azul Mezclilla
const descripcionIsabelAzulMezclilla = document.querySelector(
    ".descripcion-isabel-azul-mezclilla"
);

if (descripcionIsabelAzulMezclilla) {
    if (idioma === "en") {
        descripcionIsabelAzulMezclilla.textContent =
            "Handbag made of 100% genuine leather " +
            "in a denim-blue shade with floral embossing, " +
            "brown handles, and a decorative tassel.";
    } else {
        descripcionIsabelAzulMezclilla.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono azul mezclilla con grabado floral, " +
            "asas en color café y borla decorativa.";
    }
}

// Translation for Letty
const descripcionLetty = document.querySelector(
    ".descripcion-letty"
);

if (descripcionLetty) {
    if (idioma === "en") {
        descripcionLetty.textContent =
            "Handbag made of 100% genuine leather " +
            "in a beige shade, with gold-tone hardware, " +
            "a decorative tassel, and a matching cosmetic pouch.";
    } else {
        descripcionLetty.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono beige, con herrajes dorados, " +
            "borla decorativa y cosmetiquera a juego.";
    }
}

// Translation for Rebeca Oscura
const descripcionRebecaOscura = document.querySelector(
    ".descripcion-rebeca-oscura"
);

if (descripcionRebecaOscura) {
    if (idioma === "en") {
        descripcionRebecaOscura.textContent =
            "Handbag made of 100% genuine leather " +
            "in a dark shade with floral embossing, " +
            "a metal clasp, and an elegant handcrafted design.";
    } else {
        descripcionRebecaOscura.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono oscuro con grabado floral, " +
            "broche metálico y un elegante diseño artesanal.";
    }
}

// Translation for Rebeca
const descripcionRebeca = document.querySelector(
    ".descripcion-rebeca"
);

if (descripcionRebeca) {
    if (idioma === "en") {
        descripcionRebeca.textContent =
            "Handbag made of 100% genuine leather " +
            "in a white shade with a pebbled leather finish, " +
            "a metal clasp, and an elegant handcrafted design.";
    } else {
        descripcionRebeca.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono blanco con piel flother, " +
            "broche metálico y un elegante diseño artesanal.";
    }
}

// Translation for Rebeca Chocolate
const descripcionRebecaChocolate = document.querySelector(
    ".descripcion-rebeca-chocolate"
);

if (descripcionRebecaChocolate) {
    if (idioma === "en") {
        descripcionRebecaChocolate.textContent =
            "Handbag made of 100% genuine leather " +
            "in a chocolate shade with an oiled leather finish, " +
            "floral embossing, a gold-tone metal clasp, " +
            "and a decorative tassel.";
    } else {
        descripcionRebecaChocolate.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono chocolate con acabado graso, " +
            "grabado floral, broche metálico dorado " +
            "y borla decorativa.";
    }
}

// Translation for Paola
const descripcionPaola = document.querySelector(
    ".descripcion-paola"
);

if (descripcionPaola) {
    if (idioma === "en") {
        descripcionPaola.textContent =
            "Handbag made of 100% genuine leather " +
            "in a teal blue shade with floral embossing, " +
            "a honey-colored braided strap, and metal hardware. " +
            "Its elegant handcrafted design is ideal " +
            "for any occasion.";
    } else {
        descripcionPaola.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono azul petróleo con grabado floral, " +
            "asa trenzada en tono miel y herrajes metálicos. " +
            "Su diseño elegante y artesanal es ideal " +
            "para cualquier ocasión.";
    }
}

// Translation for Paola Chocolate
const descripcionPaolaChocolate = document.querySelector(
    ".descripcion-paola-chocolate"
);

if (descripcionPaolaChocolate) {
    if (idioma === "en") {
        descripcionPaolaChocolate.textContent =
            "Handbag made of 100% genuine leather " +
            "in chocolate brown with floral embossing " +
            "and metal hardware. " +
            "Its elegant handcrafted design is ideal " +
            "for any occasion.";
    } else {
        descripcionPaolaChocolate.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono chocolate con grabado floral " +
            "y herrajes metálicos. " +
            "Su diseño elegante y artesanal es ideal " +
            "para cualquier ocasión.";
    }
}

// Translation for Paulet Oro Rosado
const descripcionPauletOroRosado = document.querySelector(
    ".descripcion-paulet-oro-rosado"
);

if (descripcionPauletOroRosado) {
    if (idioma === "en") {
        descripcionPauletOroRosado.textContent =
            "Handbag made of 100% genuine leather " +
            "in a rose gold shade with a pebbled leather finish, " +
            "gold-tone hardware, and a beautiful floral scarf " +
            "that complements its elegant design.";
    } else {
        descripcionPauletOroRosado.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono oro rosado con textura flother, " +
            "herrajes dorados y una hermosa mascada " +
            "floral que complementa su diseño elegante.";
    }
}

// Translation for Irazu Vino
const descripcionIrazuVino = document.querySelector(
    ".descripcion-irazu-vino"
);

if (descripcionIrazuVino) {
    if (idioma === "en") {
        descripcionIrazuVino.textContent =
            "Handbag made of 100% genuine leather " +
            "in a wine-red shade with crocodile-style embossing, " +
            "a top handle, and a gold-tone clasp.";
    } else {
        descripcionIrazuVino.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono vino con grabado tipo cocodrilo, " +
            "asa superior y broche dorado.";
    }
}

// Translation for Irazu Oscura
const descripcionIrazuOscura = document.querySelector(
    ".descripcion-irazu-oscura"
);

if (descripcionIrazuOscura) {
    if (idioma === "en") {
        descripcionIrazuOscura.textContent =
            "Handbag made of 100% genuine leather " +
            "in a dark shade with crocodile-style embossing, " +
            "a top handle, and a gold-tone clasp.";
    } else {
        descripcionIrazuOscura.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono oscuro con grabado tipo cocodrilo, " +
            "asa superior y broche dorado.";
    }
}

// Translation for Irazu Roja
const descripcionIrazuRoja = document.querySelector(
    ".descripcion-irazu-roja"
);

if (descripcionIrazuRoja) {
    if (idioma === "en") {
        descripcionIrazuRoja.textContent =
            "Handbag made of 100% genuine leather " +
            "in red with crocodile-style embossing, " +
            "a top handle and a gold-tone clasp. " +
            "Elegant and sophisticated design.";
    } else {
        descripcionIrazuRoja.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en color rojo con grabado tipo cocodrilo, " +
            "asa superior y broche dorado. " +
            "Diseño elegante y sofisticado.";
    }
}

// Translation for Elisa
const descripcionElisa = document.querySelector(
    ".descripcion-elisa"
);

if (descripcionElisa) {
    if (idioma === "en") {
        descripcionElisa.textContent =
            "Handbag made of 100% genuine leather " +
            "in a brown shade with a pebbled texture, " +
            "a long handle, and an elegant, versatile design.";
    } else {
        descripcionElisa.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono café, con textura flother, " +
            "asa larga y un diseño elegante y versátil.";
    }
}

// Translation for Dominica Roja
const descripcionDominicaRoja = document.querySelector(
    ".descripcion-dominica-roja"
);

if (descripcionDominicaRoja) {
    if (idioma === "en") {
        descripcionDominicaRoja.textContent =
            "Handbag made of 100% genuine leather " +
            "in red with a pebbled texture, " +
            "short handles and an adjustable shoulder strap. " +
            "Elegant, spacious, and versatile design.";
    } else {
        descripcionDominicaRoja.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en color rojo, con textura flother, " +
            "asas cortas y correa larga ajustable. " +
            "Diseño elegante, amplio y versátil.";
    }
}

// Translation for Dominica Rosita
const descripcionDominicaRosita = document.querySelector(
    ".descripcion-dominica-rosita"
);

if (descripcionDominicaRosita) {
    if (idioma === "en") {
        descripcionDominicaRosita.textContent =
            "Handbag made of 100% genuine leather " +
            "in light pink with a pebbled texture, " +
            "short handles and an adjustable shoulder strap. " +
            "Elegant, spacious, and versatile design.";
    } else {
        descripcionDominicaRosita.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono rosa claro, con textura flother, " +
            "asas cortas y correa larga ajustable. " +
            "Diseño elegante, amplio y versátil.";
    }
}

// Translation for Monse
const descripcionMonse = document.querySelector(
    ".descripcion-monse"
);

if (descripcionMonse) {
    if (idioma === "en") {
        descripcionMonse.textContent =
            "Handbag made of 100% genuine leather " +
            "in black with floral embossing, " +
            "short handles and an adjustable shoulder strap. " +
            "Elegant, spacious, and versatile design.";
    } else {
        descripcionMonse.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en color negro con grabado floral, " +
            "asas cortas y correa larga ajustable. " +
            "Diseño elegante, amplio y versátil.";
    }
}

// Translation for Giselle Chocolate
const descripcionGiselleChocolate = document.querySelector(
    ".descripcion-giselle-chocolate"
);

if (descripcionGiselleChocolate) {
    if (idioma === "en") {
        descripcionGiselleChocolate.textContent =
            "Handbag made of 100% genuine leather " +
            "in chocolate brown with floral embossing, " +
            "dark brown handles and gold-tone details. " +
            "Elegant, spacious, and versatile design.";
    } else {
        descripcionGiselleChocolate.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono chocolate con grabado floral, " +
            "asas en tono café oscuro y detalles dorados. " +
            "Diseño elegante, amplio y versátil.";
    }
}

// Translation for Luz Gris
const descripcionLuzGris = document.querySelector(
    ".descripcion-luz-gris"
);

if (descripcionLuzGris) {
    if (idioma === "en") {
        descripcionLuzGris.textContent =
            "Handbag made of 100% genuine leather " +
            "in a gray shade with floral embossing, " +
            "a brown handle, and an elegant handcrafted design.";
    } else {
        descripcionLuzGris.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono gris con grabado floral, " +
            "asa color café y un elegante diseño artesanal.";
    }
}

// Translation for Luz Cafe Claro
const descripcionLuzCafeClaro = document.querySelector(
    ".descripcion-luz-cafe-claro"
);

if (descripcionLuzCafeClaro) {
    if (idioma === "en") {
        descripcionLuzCafeClaro.textContent =
            "Handbag made of 100% genuine leather " +
            "in a light brown shade with floral embossing, " +
            "a top handle, and delicate handcrafted details.";
    } else {
        descripcionLuzCafeClaro.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono café claro con grabado floral, " +
            "asa superior y delicados acabados artesanales.";
    }
}

// Translation for Luz Cafe Oscuro
const descripcionLuzCafeOscuro = document.querySelector(
    ".descripcion-luz-cafe-oscuro"
);

if (descripcionLuzCafeOscuro) {
    if (idioma === "en") {
        descripcionLuzCafeOscuro.textContent =
            "Handbag made of 100% genuine leather " +
            "in a dark brown shade with floral embossing, " +
            "a top handle, and an elegant handcrafted design.";
    } else {
        descripcionLuzCafeOscuro.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono café oscuro con grabado floral, " +
            "asa superior y un diseño artesanal elegante.";
    }
}

// Translation for Cartera Yare Gris Chocolate
const descripcionYareGrisChocolate = document.querySelector(
    ".descripcion-yare-gris-chocolate"
);

if (descripcionYareGrisChocolate) {
    if (idioma === "en") {
        descripcionYareGrisChocolate.textContent =
            "Wallet made of 100% genuine leather " +
            "in a chocolate-gray shade with floral embossing, " +
            "a gold-tone zipper, and elegant handcrafted details.";
    } else {
        descripcionYareGrisChocolate.textContent =
            "Cartera elaborada en 100% piel genuina, " +
            "en tono gris chocolate con grabado floral, " +
            "cierre dorado y elegantes acabados artesanales.";
    }
}

// Translation for Cartera Yare Blanco con Oscuro
const descripcionYareBlancoOscuro = document.querySelector(
    ".descripcion-yare-blanco-oscuro"
);

if (descripcionYareBlancoOscuro) {
    if (idioma === "en") {
        descripcionYareBlancoOscuro.textContent =
            "Wallet made of 100% genuine leather " +
            "with floral embossing in white and dark shades, " +
            "brown accents, and a gold-tone zipper.";
    } else {
        descripcionYareBlancoOscuro.textContent =
            "Cartera elaborada en 100% piel genuina, " +
            "con grabado floral en tonos blanco y oscuro, " +
            "detalles color café y cierre dorado.";
    }
}

// Translation for Cartera Yare Oscura
const descripcionYareOscura = document.querySelector(
    ".descripcion-yare-oscura"
);

if (descripcionYareOscura) {
    if (idioma === "en") {
        descripcionYareOscura.textContent =
            "Wallet made of 100% genuine leather " +
            "in a dark shade with a pebbled texture, " +
            "a gold-tone zipper, and a classic, elegant design.";
    } else {
        descripcionYareOscura.textContent =
            "Cartera elaborada en 100% piel genuina, " +
            "en tono oscuro con textura flother, " +
            "cierre dorado y un diseño clásico y elegante.";
    }
}

// Translation for Cartera Lulu Chocolate
const descripcionLuluChocolate = document.querySelector(
    ".descripcion-lulu-chocolate"
);

if (descripcionLuluChocolate) {
    if (idioma === "en") {
        descripcionLuluChocolate.textContent =
            "Wallet made of 100% genuine leather " +
            "in a chocolate-brown shade with a pebbled texture, " +
            "a gold-tone zipper, and a practical, elegant design.";
    } else {
        descripcionLuluChocolate.textContent =
            "Cartera elaborada en 100% piel genuina, " +
            "en tono chocolate con textura flother, " +
            "cierre dorado y un diseño práctico y elegante.";
    }
}

// Translation for Cartera Lulu Miel
const descripcionLuluMiel = document.querySelector(
    ".descripcion-lulu-miel"
);

if (descripcionLuluMiel) {
    if (idioma === "en") {
        descripcionLuluMiel.textContent =
            "Wallet made of 100% genuine leather " +
            "in a dark honey shade with a pebbled texture, " +
            "a gold-tone zipper, and an elegant, versatile design.";
    } else {
        descripcionLuluMiel.textContent =
            "Cartera elaborada en 100% piel genuina, " +
            "en tono miel oscura con textura flother, " +
            "cierre dorado y un diseño elegante y versátil.";
    }
}

// Traducción de Rocio Azul con Dorado
const descripcionRocioAzulDorado = document.querySelector(
  ".descripcion-rocio-azul-dorado"
);

if (descripcionRocioAzulDorado) {
  if (idioma === "en") {
    descripcionRocioAzulDorado.textContent =
      "Genuine leather handbag in blue with gold-tone " +
      "details and an elegant design.";
  } else {
    descripcionRocioAzulDorado.textContent =
      "Bolsa de piel genuina en tono azul con " +
      "detalles dorados y un diseño elegante.";
  }
}

// Traducción de Rocio Oscuro
const descripcionRocioOscuro = document.querySelector(
  ".descripcion-rocio-oscuro"
);

if (descripcionRocioOscuro) {
  if (idioma === "en") {
    descripcionRocioOscuro.textContent =
      "Genuine leather handbag in a dark shade, " +
      "featuring an elegant and versatile design.";
  } else {
    descripcionRocioOscuro.textContent =
      "Bolsa de piel genuina en tono oscuro, " +
      "con un diseño elegante y versátil.";
  }
}

// Traducción de Sobre 2
const descripcionSobre2 = document.querySelector(
  ".descripcion-sobre-2"
);

if (descripcionSobre2) {
  if (idioma === "en") {
    descripcionSobre2.textContent =
      "Genuine leather handbag with an elegant, " +
      "practical, and versatile design for any occasion.";
  } else {
    descripcionSobre2.textContent =
      "Bolsa de piel genuina con un diseño elegante, " +
      "práctico y versátil para cualquier ocasión.";
  }
}

// Traducción de Valeria
const descripcionValeria = document.querySelector(
  ".descripcion-valeria"
);

if (descripcionValeria) {
  if (idioma === "en") {
    descripcionValeria.textContent =
      "Genuine leather handbag with an elegant " +
      "and versatile design, ideal for any occasion.";
  } else {
    descripcionValeria.textContent =
      "Bolsa de piel genuina con un diseño elegante " +
      "y versátil, ideal para cualquier ocasión.";
  }
}

/* ===== NUEVA COLECCIÓN: ESPAÑOL E INGLÉS ===== */

const traduccionesNuevaColeccion = {
  "descripcion-carolina-pelo-res": {
    es: "Bolsa artesanal elaborada en piel genuina, con detalles de pelo de res que le dan un estilo único, elegante y auténtico.",
    en: "Handcrafted genuine leather handbag featuring cowhide hair details that give it a unique, elegant, and authentic style."
  },
  "descripcion-carolina-oscura-bronze": {
    es: "Bolsa de piel genuina en tono oscuro, con elegantes detalles en bronce que resaltan su diseño artesanal y sofisticado.",
    en: "Genuine leather handbag in a dark shade, featuring elegant bronze-tone details that highlight its handcrafted and sophisticated design."
  },
  "descripcion-jenny-oscura": {
    es: "Bolsa artesanal elaborada en piel genuina, con un elegante tono oscuro y detalles que resaltan su estilo único y sofisticado.",
    en: "Handcrafted genuine leather handbag in an elegant dark shade, featuring details that highlight its unique and sophisticated style."
  },
  "descripcion-keli-vibora": {
    es: "Bolsa de piel genuina con un llamativo diseño de textura tipo víbora, que combina elegancia, personalidad y un estilo sofisticado.",
    en: "Genuine leather handbag featuring an eye-catching snakeskin-inspired texture that combines elegance, personality, and sophisticated style."
  },
  "descripcion-keli-oscura": {
    es: "Bolsa elaborada en 100% piel genuina, en un elegante tono oscuro que combina estilo, versatilidad y sofisticación. Ideal para complementar cualquier ocasión.",
    en: "Handbag made from 100% genuine leather in an elegant dark shade, combining style, versatility, and sophistication. Perfect for any occasion."
  },
  "descripcion-keli-roja": {
    es: "Bolsa elaborada en 100% piel genuina, en un hermoso tono rojo que destaca por su elegancia y personalidad. Ideal para darle un toque especial a cualquier estilo.",
    en: "Handbag made from 100% genuine leather in a beautiful red shade that stands out for its elegance and personality. Perfect for adding a special touch to any outfit."
  },
  "descripcion-mayte-graso": {
    es: "Bolsa artesanal elaborada en piel genuina, con acabado tipo graso y detalles de pelo de res que resaltan su estilo auténtico, elegante y sofisticado.",
    en: "Handcrafted genuine leather handbag featuring an oiled-leather finish and cowhide hair details that highlight its authentic, elegant, and sophisticated style."
  },
  "descripcion-nataly-oscura": {
    es: "Bolsa elaborada en 100% piel genuina, en un elegante tono oscuro que resalta su diseño artesanal y sofisticado. Perfecta para complementar tu estilo en cualquier ocasión.",
    en: "Handbag made from 100% genuine leather in an elegant dark shade that highlights its handcrafted and sophisticated design. Perfect for complementing your style on any occasion."
  },
  "descripcion-regina": {
    es: "Bolsa artesanal elaborada en 100% piel genuina, con un diseño elegante y sofisticado que combina estilo, personalidad y versatilidad. Ideal para cualquier ocasión.",
    en: "Handcrafted handbag made from 100% genuine leather, featuring an elegant and sophisticated design that combines style, personality, and versatility. Ideal for any occasion."
  },
  "descripcion-rocio-flother-rosa": {
    es: "Bolsa elaborada en 100% piel genuina, con un hermoso acabado Flother en tono rosa que resalta su elegancia y estilo femenino. Un diseño sofisticado ideal para cualquier ocasión.",
    en: "Handbag made from 100% genuine leather, featuring a beautiful pink Flother finish that highlights its elegance and feminine style. A sophisticated design perfect for any occasion."
  },
  "descripcion-samanta-oscura": {
    es: "Bolsa artesanal elaborada en 100% piel genuina, en un elegante tono oscuro que resalta su diseño sofisticado. Una pieza versátil y con personalidad, ideal para complementar cualquier estilo.",
    en: "Handcrafted handbag made from 100% genuine leather in an elegant dark shade that highlights its sophisticated design. A versatile piece full of personality, perfect for complementing any style."
  },
  "descripcion-sofi-2": {
    es: "Bolsa elaborada en 100% piel genuina, con un diseño elegante y versátil que combina estilo y personalidad. Perfecta para complementar cualquier ocasión con un toque sofisticado.",
    en: "Handbag made from 100% genuine leather, featuring an elegant and versatile design that combines style and personality. Perfect for adding a sophisticated touch to any occasion."
  }
};

Object.entries(traduccionesNuevaColeccion).forEach(
  ([clase, textos]) => {
    const descripcion = document.querySelector("." + clase);

    if (descripcion) {
      descripcion.textContent = textos[idioma];
    }
  }
);

/* Traducción de Sofi2 */

const descripcionSofi2 = document.querySelector(
    ".descripcion-sofi-2"
);

if (descripcionSofi2) {
    if (idioma === "en") {
        descripcionSofi2.textContent =
            "Handbag made from 100% genuine leather, " +
            "featuring an elegant and versatile design " +
            "that combines style and personality. " +
            "Perfect for adding a sophisticated touch " +
            "to any occasion.";
    } else {
        descripcionSofi2.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "con un diseño elegante y versátil " +
            "que combina estilo y personalidad. " +
            "Perfecta para complementar cualquier " +
            "ocasión con un toque sofisticado.";
    }
}


/* ===== TRADUCCIÓN DE MICHELLE ===== */

const descripcionMichelle = document.querySelector(
  ".descripcion-michelle"
);

if (descripcionMichelle) {
  if (idioma === "en") {
    descripcionMichelle.textContent =
      "Handbag made from 100% genuine leather, " +
      "featuring an elegant and versatile design. " +
      "Perfect for complementing your style " +
      "on any occasion.";
  } else {
    descripcionMichelle.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "con un diseño elegante y versátil. " +
      "Ideal para complementar tu estilo " +
      "en cualquier ocasión.";
  }
}


/* ===== TRADUCCIÓN DE DAISY ===== */

const descripcionDaisy = document.querySelector(
  ".descripcion-daisy"
);

if (descripcionDaisy) {
  if (idioma === "en") {
    descripcionDaisy.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a burgundy color with an oiled leather finish. " +
      "An elegant and versatile design, " +
      "perfect for any occasion.";
  } else {
    descripcionDaisy.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en tono guinda con acabado graso. " +
      "Un diseño elegante y versátil, " +
      "ideal para complementar cualquier ocasión.";
  }
}


/* ===== TRADUCCIÓN DE NATALY BEIGE ===== */

const descripcionNatalyBeige = document.querySelector(
  ".descripcion-nataly-beige"
);

if (descripcionNatalyBeige) {
  if (idioma === "en") {
    descripcionNatalyBeige.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a beige tone with bronze details. " +
      "Its elegant and versatile design is perfect " +
      "for complementing any occasion.";
  } else {
    descripcionNatalyBeige.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en tono beige con detalles bronze. " +
      "Su diseño elegante y versátil es ideal " +
      "para complementar cualquier ocasión.";
  }
}


/* ===== TRADUCCIÓN DE DAMIANA ===== */

const descripcionDamiana = document.querySelector(
  ".descripcion-damiana"
);

if (descripcionDamiana) {
  if (idioma === "en") {
    descripcionDamiana.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a beige tone with an oiled leather finish " +
      "and bronze details. Its elegant and practical " +
      "design is perfect for any occasion.";
  } else {
    descripcionDamiana.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en tono beige con acabado graso y " +
      "detalles bronze. Su diseño elegante " +
      "y práctico es ideal para cualquier ocasión.";
  }
}


/* ===== TRADUCCIÓN DE RENATA CHOCOLATE ===== */

const descripcionRenata = document.querySelector(
  ".descripcion-renata"
);

if (descripcionRenata) {
  if (idioma === "en") {
    descripcionRenata.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a chocolate brown tone with an oiled " +
      "leather finish. Its elegant and sophisticated " +
      "design is perfect for any occasion.";
  } else {
    descripcionRenata.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en tono chocolate con acabado graso. " +
      "Su diseño elegante y sofisticado " +
      "es perfecto para complementar " +
      "cualquier ocasión.";
  }
}


/* ===== TRADUCCIÓN DE KELI ROSITA ===== */

const descripcionKeliRosita = document.querySelector(
  ".descripcion-keli-rosita"
);

if (descripcionKeliRosita) {
  if (idioma === "en") {
    descripcionKeliRosita.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a delicate pink shade with a flother " +
      "leather finish. Its feminine and versatile " +
      "design is perfect for adding a touch of " +
      "elegance to any occasion.";
  } else {
    descripcionKeliRosita.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en un delicado tono rosa con acabado " +
      "flother. Su diseño femenino y versátil " +
      "es ideal para complementar cualquier " +
      "ocasión con un toque de elegancia.";
  }
}


/* ===== TRADUCCIÓN DE CAMILA OSCURA ===== */

const descripcionCamilaOscura = document.querySelector(
  ".descripcion-camila-oscura"
);

if (descripcionCamilaOscura) {
  if (idioma === "en") {
    descripcionCamilaOscura.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a dark shade with an oiled leather finish. " +
      "Its elegant and versatile design is perfect " +
      "for complementing any occasion.";
  } else {
    descripcionCamilaOscura.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en tono oscuro con acabado graso. " +
      "Su diseño elegante y versátil es ideal " +
      "para complementar cualquier ocasión.";
  }
}

/* ===== TRADUCCIÓN DE CAMILA CHOCOLATE ===== */

const descripcionCamilaChocolate = document.querySelector(
  ".descripcion-camila-chocolate"
);

if (descripcionCamilaChocolate) {
  if (idioma === "en") {
    descripcionCamilaChocolate.textContent =
      "Handbag made from 100% genuine leather, " +
      "in a chocolate brown shade with an oiled " +
      "leather finish. Its elegant and versatile " +
      "design is perfect for any occasion.";
  } else {
    descripcionCamilaChocolate.textContent =
      "Bolsa elaborada en 100% piel genuina, " +
      "en tono chocolate con acabado graso. " +
      "Su diseño elegante y versátil es ideal " +
      "para complementar cualquier ocasión.";
  }
}

/* ===== TRADUCCIÓN DE CARTERA ESTEFY ===== */

const descripcionCarteraEstefy = document.querySelector(
  ".descripcion-cartera-estefy"
);

if (descripcionCarteraEstefy) {
  if (idioma === "en") {
    descripcionCarteraEstefy.textContent =
      "Wallet made from 100% genuine leather, " +
      "with cowhide hair details. Its elegant " +
      "and practical design is perfect for " +
      "complementing your style and carrying " +
      "your everyday essentials.";
  } else {
    descripcionCarteraEstefy.textContent =
      "Cartera elaborada en 100% piel genuina, " +
      "con detalles de pelo de res. " +
      "Su diseño elegante y práctico es ideal " +
      "para complementar tu estilo y llevar " +
      "tus artículos esenciales.";
  }
}

// Translation for Cartera Estefy Laminada
const descripcionCarteraEstefyLaminada = document.querySelector(
    ".descripcion-cartera-estefy-laminada"
);

if (descripcionCarteraEstefyLaminada) {
    if (idioma === "en") {
        descripcionCarteraEstefyLaminada.textContent =
            "Wallet made from 100% genuine leather, " +
            "with cowhide hair details and a laminated finish. " +
            "Its elegant, compact, and practical design is ideal " +
            "for complementing your style and carrying " +
            "your everyday essentials.";
    } else {
        descripcionCarteraEstefyLaminada.textContent =
            "Cartera elaborada en 100% piel genuina, " +
            "con detalles de pelo de res y acabado laminado. " +
            "Su diseño elegante, compacto y práctico es ideal " +
            "para complementar tu estilo y llevar " +
            "tus artículos esenciales.";
    }
}

/* ===== CARTERÓN DAFNE GRIS OSCURO ===== */

const descripcionCarteronDafneGris = document.querySelector(
    ".descripcion-dafne-gris-oscuro"
);

if (descripcionCarteronDafneGris) {
    if (idioma === "en") {
        descripcionCarteronDafneGris.textContent =
            "Genuine leather wallet in dark gray, " +
            "featuring floral embossing, gold-tone " +
            "hardware, and multiple compartments.";
    } else {
        descripcionCarteronDafneGris.textContent =
            "Carterón de piel genuina en gris oscuro, " +
            "con grabado floral, herrajes dorados " +
            "y múltiples compartimentos.";
    }
}

/* ===== SOBRE 2 ===== */

const descripcionSobre2Nueva = document.querySelector(
    ".descripcion-sobre-2"
);

if (descripcionSobre2Nueva) {
    if (idioma === "en") {
        descripcionSobre2Nueva.textContent =
            "Genuine leather handbag with an elegant, " +
            "practical, and versatile design " +
            "for any occasion.";
    } else {
        descripcionSobre2Nueva.textContent =
            "Bolsa de piel genuina con un diseño " +
            "elegante, práctico y versátil " +
            "para cualquier ocasión.";
    }
}

/* ===== CARTERÓN DAFNE CHOCOLATE ===== */

const descripcionDafneChocolate = document.querySelector(
    ".descripcion-dafne-chocolate"
);

if (descripcionDafneChocolate) {
    if (idioma === "en") {
        descripcionDafneChocolate.textContent =
            "Genuine leather wallet in a chocolate brown shade, " +
            "featuring floral embossing, gold-tone hardware, " +
            "and multiple compartments.";
    } else {
        descripcionDafneChocolate.textContent =
            "Carterón de piel genuina en tono chocolate, " +
            "con grabado floral, herrajes dorados " +
            "y múltiples compartimentos.";
    }
}

/* ===== RUBY CHOCOLATE CON DORADO ===== */

const descripcionRubyChocolateDorado = document.querySelector(
    ".descripcion-ruby-chocolate-dorado"
);

if (descripcionRubyChocolateDorado) {
    if (idioma === "en") {
        descripcionRubyChocolateDorado.textContent =
            "Handbag crafted from 100% genuine leather " +
            "in a chocolate brown shade with gold-tone details. " +
            "Its elegant and sophisticated design complements " +
            "any occasion with a unique style.";
    } else {
        descripcionRubyChocolateDorado.textContent =
            "Bolsa elaborada en 100% piel genuina, " +
            "en tono chocolate con detalles dorados. " +
            "Su diseño elegante y sofisticado complementa " +
            "cualquier ocasión con un estilo único.";
    }
}

/* ===== MIA PELO DE RES ===== */

const descripcionMiaPeloRes = document.querySelector(
    ".descripcion-mia-pelo-res"
);

if (descripcionMiaPeloRes) {
    if (idioma === "en") {
        descripcionMiaPeloRes.textContent =
            "Handbag crafted from 100% genuine leather " +
            "with cowhide hair. Its natural texture and " +
            "elegant design add personality and " +
            "distinction to any occasion.";
    } else {
        descripcionMiaPeloRes.textContent =
            "Bolsa elaborada en 100% piel genuina " +
            "con pelo de res. Su textura natural y " +
            "diseño elegante aportan personalidad " +
            "y distinción a cualquier ocasión.";
    }
}

/* ===== ROCIO CHOCOLATE ===== */

const descripcionRocioChocolate = document.querySelector(
    ".descripcion-rocio-chocolate"
);

if (descripcionRocioChocolate) {
    if (idioma === "en") {
        descripcionRocioChocolate.textContent =
            "Handbag crafted from 100% genuine pebbled leather " +
            "in a chocolate brown shade. Its texture and elegant " +
            "design offer a sophisticated and timeless style.";
    } else {
        descripcionRocioChocolate.textContent =
            "Bolsa elaborada en 100% piel genuina flother " +
            "en tono chocolate. Su textura y diseño elegante " +
            "ofrecen un estilo sofisticado y atemporal.";
    }
}

/* ===== ROCIO ROJA ===== */

const descripcionRocioRoja = document.querySelector(
    ".descripcion-rocio-roja"
);

if (descripcionRocioRoja) {
    if (idioma === "en") {
        descripcionRocioRoja.textContent =
            "Handbag crafted from 100% genuine oiled leather " +
            "in a red shade. Its color and elegant design " +
            "add personality and distinction to your style.";
    } else {
        descripcionRocioRoja.textContent =
            "Bolsa elaborada en 100% piel genuina graso " +
            "en tono rojo. Su color y diseño elegante " +
            "aportan personalidad y distinción a tu estilo.";
    }
}

/* ===== ROCIO VERDE ===== */

const descripcionRocioVerde = document.querySelector(
    ".descripcion-rocio-verde"
);

if (descripcionRocioVerde) {
    if (idioma === "en") {
        descripcionRocioVerde.textContent =
            "Handbag crafted from 100% genuine oiled leather " +
            "in a green shade. Its sophisticated design combines " +
            "elegance, personality, and versatility.";
    } else {
        descripcionRocioVerde.textContent =
            "Bolsa elaborada en 100% piel genuina graso " +
            "en tono verde. Su diseño sofisticado combina " +
            "elegancia, personalidad y versatilidad.";
    }
}

/* ===== DAMIANA GRIS CLARO ===== */

const descripcionDamianaGrisClaro = document.querySelector(
    ".descripcion-damiana-gris-claro"
);

if (descripcionDamianaGrisClaro) {
    if (idioma === "en") {
        descripcionDamianaGrisClaro.textContent =
            "Handbag crafted from 100% genuine oiled leather " +
            "in a light gray shade. Its elegant and versatile " +
            "design complements any style.";
    } else {
        descripcionDamianaGrisClaro.textContent =
            "Bolsa elaborada en 100% piel genuina graso " +
            "en tono gris claro. Su diseño elegante y " +
            "versátil complementa cualquier estilo.";
    }
}

/* ===== DAMIANA GRIS OSCURO ===== */

const descripcionDamianaGrisOscuro = document.querySelector(
    ".descripcion-damiana-gris-oscuro"
);

if (descripcionDamianaGrisOscuro) {
    if (idioma === "en") {
        descripcionDamianaGrisOscuro.textContent =
            "Handbag crafted from 100% genuine oiled leather " +
            "in a dark gray shade. Its sophisticated design " +
            "offers elegance and timeless style.";
    } else {
        descripcionDamianaGrisOscuro.textContent =
            "Bolsa elaborada en 100% piel genuina graso " +
            "en tono gris oscuro. Su diseño sofisticado " +
            "ofrece elegancia y un estilo atemporal.";
    }
}

/* ===== MILY ROJA ===== */

const descripcionMilyRoja = document.querySelector(
    ".descripcion-mily-roja"
);

if (descripcionMilyRoja) {
    if (idioma === "en") {
        descripcionMilyRoja.textContent =
            "Handbag crafted from 100% genuine suede leather " +
            "in a red shade. Its soft texture and elegant design " +
            "add personality and distinction to your style.";
    } else {
        descripcionMilyRoja.textContent =
            "Bolsa elaborada en 100% piel genuina de gamuza " +
            "en tono rojo. Su textura suave y diseño elegante " +
            "aportan personalidad y distinción a tu estilo.";
    }
}

/* ===== MILY OSCURA ===== */

const descripcionMilyOscura = document.querySelector(
    ".descripcion-mily-oscura"
);

if (descripcionMilyOscura) {
    if (idioma === "en") {
        descripcionMilyOscura.textContent =
            "Handbag crafted from 100% genuine suede leather " +
            "in a dark shade. Its soft texture and sophisticated " +
            "design offer elegance and versatility.";
    } else {
        descripcionMilyOscura.textContent =
            "Bolsa elaborada en 100% piel genuina de gamuza " +
            "en tono oscuro. Su textura suave y diseño " +
            "sofisticado ofrecen elegancia y versatilidad.";
    }
}

/* ===== CARTERA DAFNE AZUL ===== */

const descripcionCarteraDafneAzul = document.querySelector(
    ".descripcion-cartera-dafne-azul"
);

if (descripcionCarteraDafneAzul) {
    if (idioma === "en") {
        descripcionCarteraDafneAzul.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a blue shade. Its practical and elegant design " +
            "is ideal for complementing your everyday style.";
    } else {
        descripcionCarteraDafneAzul.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono azul. Su diseño práctico y elegante " +
            "es ideal para complementar tu estilo diario.";
    }
}

/* ===== CARTERA DAFNE CHOCOLATE ===== */

const descripcionCarteraDafneChocolate = document.querySelector(
    ".descripcion-cartera-dafne-chocolate"
);

if (descripcionCarteraDafneChocolate) {
    if (idioma === "en") {
        descripcionCarteraDafneChocolate.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a dark chocolate brown shade. Its sophisticated " +
            "design combines functionality and elegance.";
    } else {
        descripcionCarteraDafneChocolate.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono chocolate oscuro. Su diseño sofisticado " +
            "combina funcionalidad y elegancia.";
    }
}

/* ===== CARTERA DAFNE OSCURA ===== */

const descripcionCarteraDafneOscura = document.querySelector(
    ".descripcion-cartera-dafne-oscura"
);

if (descripcionCarteraDafneOscura) {
    if (idioma === "en") {
        descripcionCarteraDafneOscura.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a dark shade. Its elegant and versatile design " +
            "offers functionality and timeless style.";
    } else {
        descripcionCarteraDafneOscura.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono oscuro. Su diseño elegante y versátil " +
            "ofrece funcionalidad y un estilo atemporal.";
    }
}

/* ===== CARTERA YARE CAFESITA ===== */

const descripcionCarteraYareCafesita = document.querySelector(
    ".descripcion-cartera-yare-cafesita"
);

if (descripcionCarteraYareCafesita) {
    if (idioma === "en") {
        descripcionCarteraYareCafesita.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a brown shade. Its practical and elegant design " +
            "complements your everyday style.";
    } else {
        descripcionCarteraYareCafesita.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono café. Su diseño práctico y elegante " +
            "complementa tu estilo diario.";
    }
}

/* ===== CARTERA YARE OSCURA GRASO ===== */

const descripcionCarteraYareOscuraGraso = document.querySelector(
    ".descripcion-cartera-yare-oscura-graso"
);

if (descripcionCarteraYareOscuraGraso) {
    if (idioma === "en") {
        descripcionCarteraYareOscuraGraso.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a dark shade. Its sophisticated design combines " +
            "elegance and functionality.";
    } else {
        descripcionCarteraYareOscuraGraso.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono oscuro. Su diseño sofisticado combina " +
            "elegancia y funcionalidad.";
    }
}

/* ===== CARTERA YARE CAFE CLARO ===== */

const descripcionCarteraYareCafeClaro = document.querySelector(
    ".descripcion-cartera-yare-cafe-claro"
);

if (descripcionCarteraYareCafeClaro) {
    if (idioma === "en") {
        descripcionCarteraYareCafeClaro.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a light brown shade. Its versatile and elegant " +
            "design offers a natural and timeless style.";
    } else {
        descripcionCarteraYareCafeClaro.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono café claro. Su diseño versátil y " +
            "elegante ofrece un estilo natural y atemporal.";
    }
}

/* ===== CARTERA YARE GUINDA ===== */

const descripcionCarteraYareGuinda = document.querySelector(
    ".descripcion-cartera-yare-guinda"
);

if (descripcionCarteraYareGuinda) {
    if (idioma === "en") {
        descripcionCarteraYareGuinda.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a burgundy shade. Its color and elegant design " +
            "add personality and sophistication.";
    } else {
        descripcionCarteraYareGuinda.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono guinda. Su color y diseño elegante " +
            "aportan personalidad y sofisticación.";
    }
}

/* ===== CARTERA NICOL ROJA ===== */

const descripcionCarteraNicolRoja = document.querySelector(
    ".descripcion-cartera-nicol-roja"
);

if (descripcionCarteraNicolRoja) {
    if (idioma === "en") {
        descripcionCarteraNicolRoja.textContent =
            "Wallet crafted from 100% genuine oiled leather " +
            "in a red shade. Its practical and elegant design " +
            "adds personality and distinction to your style.";
    } else {
        descripcionCarteraNicolRoja.textContent =
            "Cartera elaborada en 100% piel genuina graso " +
            "en tono rojo. Su diseño práctico y elegante " +
            "aporta personalidad y distinción a tu estilo.";
    }
}

/* ===== CARTERA NICOL AQUA ===== */

const descripcionCarteraNicolAqua = document.querySelector(
    ".descripcion-cartera-nicol-aqua"
);

if (descripcionCarteraNicolAqua) {
    if (idioma === "en") {
        descripcionCarteraNicolAqua.textContent =
            "Wallet crafted from 100% genuine pebbled leather " +
            "in an aqua shade. Its texture and elegant design " +
            "combine freshness, style, and functionality.";
    } else {
        descripcionCarteraNicolAqua.textContent =
            "Cartera elaborada en 100% piel genuina flother " +
            "en tono aqua. Su textura y diseño elegante " +
            "combinan frescura, estilo y funcionalidad.";
    }
}

/* ===== CARTERA ARANZA ===== */

const descripcionCarteraAranza = document.querySelector(
    ".descripcion-cartera-aranza"
);

if (descripcionCarteraAranza) {
    if (idioma === "en") {
        descripcionCarteraAranza.textContent =
            "Wallet crafted from 100% genuine leather " +
            "in a dusty pink shade. Its delicate and elegant " +
            "design combines femininity and functionality.";
    } else {
        descripcionCarteraAranza.textContent =
            "Cartera elaborada en 100% piel genuina " +
            "en tono rosa palo. Su diseño delicado y " +
            "elegante combina feminidad y funcionalidad.";
    }
}

// Traducción de Nuestra Historia
const textosHistoria = {
    en: {
        titulo: "Our Story",
        p1: "Welcome to Jackie's Boutique, a space created to celebrate the style, beauty, and essence of every woman.",
        p2: "Our boutique was born from a love for 100% genuine leather handbags and designs that combine elegance, personality, and a touch of Mexican inspiration.",
        p3: "Each piece is carefully selected for women who want to carry something special that reflects their personal style.",
        lema: "Jackie's Boutique — Your style, your essence."
    },
    es: {
        titulo: "Nuestra Historia",
        p1: "Bienvenidas a Jackie's Boutique, un espacio creado para celebrar el estilo, la belleza y la esencia de cada mujer.",
        p2: "Nuestra boutique nace del gusto por las bolsas de 100% piel y por los diseños que combinan elegancia, personalidad y un toque de inspiración mexicana.",
        p3: "Cada pieza es elegida pensando en mujeres que quieren llevar consigo algo especial que refleje su propio estilo.",
        lema: "Jackie's Boutique — Tu estilo, tu esencia."
    }
};

const historia = textosHistoria[idioma];

document.querySelector(".titulo-historia").textContent = historia.titulo;
document.querySelector(".historia-1").textContent = historia.p1;
document.querySelector(".historia-2").textContent = historia.p2;
document.querySelector(".historia-3").textContent = historia.p3;
document.querySelector(".historia-lema").textContent = historia.lema;

// Traducción de Contáctanos
const textosContacto = {
    en: {
        titulo: "Contact Us",
        p1: "Interested in one of our handbags? We're here to help!",
        p2: "Contact us to learn more about our collection, availability, and upcoming designs.",
        telefono: "📱 Phone:",
        correo: "📧 Email:",
        final: "It will be our pleasure to assist you.",
        correoBoutique: "👜 Jackie's Boutique Email:",
    },
    es: {
        titulo: "Contáctanos",
        p1: "¿Te interesa alguna de nuestras bolsas? Estamos aquí para ayudarte.",
        p2: "Escríbenos para conocer nuestra colección, disponibilidad y próximos diseños.",
        telefono: "📱 Teléfono:",
        correo: "📧 Correo:",
        final: "Será un placer atenderte.",
        correoBoutique: "👜 Correo de Jackie’s Boutique:"
    }
};

const contacto = textosContacto[idioma];
document.querySelector(".contacto-correo-boutique").textContent = contacto.correoBoutique;

document.querySelector(".titulo-contacto").textContent = contacto.titulo;
document.querySelector(".contacto-1").textContent = contacto.p1;
document.querySelector(".contacto-2").textContent = contacto.p2;
document.querySelector(".contacto-telefono").textContent = contacto.telefono;
document.querySelector(".contacto-correo").textContent = contacto.correo;
document.querySelector(".contacto-final").textContent = contacto.final;

// Traducción del pie de página
const textosFooter = {
    en: {
        derechos: "© 2026 Jackie's Boutique. All rights reserved.",
        lema: "Your style, your essence."
    },
    es: {
        derechos: "© 2026 Jackie's Boutique. Todos los derechos reservados.",
        lema: "Tu estilo, tu esencia."
    }
};

const footer = textosFooter[idioma];

document.querySelector(".footer-derechos").textContent = footer.derechos;
document.querySelector(".footer-lema").textContent = footer.lema;

    // Traducir botones de los productos
document.querySelectorAll(".productos article button:not(.ver-mas-fotos)").forEach(boton => {

    if (boton.disabled || boton.classList.contains("agotado")) {
        boton.textContent = idioma === "en" ? "SOLD OUT" : "AGOTADO";
    } else {
        boton.textContent = idioma === "en"
            ? "Add to Cart 🛒"
            : "Agregar al carrito 🛒";
    }

});
    document.getElementById("btn-es").classList.toggle(
        "activo", idioma === "es"
    );

    document.getElementById("btn-en").classList.toggle(
        "activo", idioma === "en"
    );

    // Navegación
    const enlaces = document.querySelectorAll("nav a");

    if (idioma === "en") {

        document.querySelector("#inicio p").textContent =
    "Discover our collection of genuine leather handbags, created for women who seek elegance, personality, and a unique style.";

document.querySelector("#inicio a").textContent =
    "View Collection";
        enlaces[0].textContent = "Home";
        enlaces[1].textContent = "Collection";
        enlaces[2].textContent = "Our Story";
        enlaces[3].textContent = "Contact Us";

        // Carrito en inglés
enlaces[4].childNodes[0].textContent = "🛒 Cart (";

// Título del carrito en inglés
document.querySelector("#carrito h2").textContent =
    "🛒 Your Cart";

    // Botón de compra en inglés
document.getElementById("finalizar-compra").textContent =
    "Proceed to Checkout";
   
document.querySelector('label[for="zip-code"]').textContent =
  "ZIP Code:";

    document.querySelector("#checkout h3").textContent =
    "Complete Your Purchase";

    document.querySelector("#checkout p").firstChild.textContent =
    "Order Total: ";

    document.querySelector("#checkout p:nth-of-type(2)").textContent =
    "Select your payment method:";

    document.querySelector(".aviso-pedido").textContent =
    "Important: Sending your order does not reserve the handbag. We will first confirm availability and your final total. Then, we will provide payment instructions.";
// Botones para enviar el pedido en inglés
document.querySelector('#confirmar-pedido button[onclick*="sms"]').textContent =
    "📱 Send by Text";

document.querySelector('#confirmar-pedido button[onclick*="email"]').textContent =
    "✉️ Send by Email";

        // Encabezado principal
        document.querySelector("#inicio h1").textContent =
            "100% Genuine Leather Handbags";

            // Colección en inglés
document.querySelector("#coleccion h2").textContent =
    "Our Collection";

document.querySelector(".coleccion-intro").textContent =
    "Discover unique designs made from 100% genuine leather, carefully selected to highlight your style and personality.";

    } else {
        enlaces[0].textContent = "Inicio";
        enlaces[1].textContent = "Colección";
        enlaces[2].textContent = "Nuestra Historia";
        enlaces[3].textContent = "Contáctanos";

        // Carrito en español
enlaces[4].childNodes[0].textContent = "🛒 Carrito (";

// Título del carrito en español
document.querySelector("#carrito h2").textContent =
    "🛒 Tu Carrito";

    // Botón de compra en español
document.getElementById("finalizar-compra").textContent =
    "Finalizar compra";

    document.querySelector("#checkout h3").textContent =
    "Finaliza tu compra";

    document.querySelector("#checkout p").firstChild.textContent =
    "Total de tu pedido: ";

    document.querySelector("#checkout p:nth-of-type(2)").textContent =
    "Selecciona tu método de pago:";

    // Aviso importante en español
document.querySelector(".aviso-pedido").textContent =
    "Importante: enviar tu pedido no reserva la bolsa. Primero confirmaremos la disponibilidad y el total final. Después te proporcionaremos las instrucciones para realizar tu pago.";
// Botones para enviar el pedido en español
document.querySelector('#confirmar-pedido button[onclick*="sms"]').textContent =
    "📱 Enviar por mensaje";

document.querySelector('#confirmar-pedido button[onclick*="email"]').textContent =
    "✉️ Enviar por correo";

        document.querySelector("#inicio h1").textContent =
            "Bolsas de Piel 100% Genuina";
            // Colección en español
document.querySelector("#coleccion h2").textContent =
    "Nuestra Colección";

document.querySelector(".coleccion-intro").textContent =
    "Descubre diseños únicos elaborados en 100% piel, seleccionados especialmente para resaltar tu estilo y personalidad.";
    }
    document.querySelectorAll(".ver-mas-fotos").forEach(boton => {
        boton.textContent = idioma === "en" ? "View More Photos" : "Ver más fotos";
    });

    // Actualizar las instrucciones de pago al cambiar idioma
if (metodoPagoSeleccionado !== "") {
    mostrarPago(metodoPagoSeleccionado);
}
}

// Español seleccionado al cargar la página
document.addEventListener("DOMContentLoaded", function() {
    cambiarIdioma("es");
})

/* GALERÍAS — independientes del carrito y de los pagos */
const fotosAdicionales = {
    "Monse Blanco con Plata": ["Monse Blanco con Plata collage.png", "Monse Blanco con Plata portrait.jpg", "Monse Blanco con Plata side to side.png"],
    "Damiana Gris": ["Damiana Gris collage.png", "Damiana Gris portrait.jpg", "Damiana Gris side to side.png"],
    "Lesly Chocolate": ["Lesly Chocolate collage.png", "Lesly Chocolate portrait.jpg", "Lesly Chocolate side to side.png"],
    "Lesly Beige": ["Lesly Beige collage.png", "Lesly Beige portrait.jpg", "Lesly Beige side to side.png"],
    "Luz Verde Olivo": ["Luz Verde Olivo collage.png", "Luz Verde Olivo portrait.jpg", "Luz Verde Olivo side to side.png"],
    "Luz Ladrillo": ["Luz Ladrillo collage.png", "Luz Ladrillo portrait.jpg", "Luz Ladrillo side to side.png"],
    "Dalia Fuchsia": ["Dalia collage.png", "Dalia portrait.jpg", "Dalia side to side.png"],
    "Esme Rosita": ["Esme Rosita collage.png", "Esme Rosita portrait.jpg", "Esme Rosita side to side.png"],
    "Cartera Dafne Guinda": ["Cartera Dafne Guinda collage.png", "Cartera Dafne Guinda portrait.jpg", "Cartera Dafne Guinda side to side.png"],
    "Cartera Nicol Aqua Pelo": ["Cartera Nicol Aqua Pelo collage.png", "Cartera Nicol Aqua Pelo portrait.jpg"],
    "Cartera Nicol Roja Flother": ["Cartera Nicol Rojo Flother collage.png", "Cartera Nicol Rojo Flother portrait.jpg"],
    "Cartera Nicol Blanca Pelo": ["Cartera Nicol Blanca Pelo collage.png", "Cartera Nicol Blanca Pelo portrait.jpg"],


  

    
"Diana": [
  "Diana Collage.png",
  "Diana Portrait.png",
  "Diana side to side.png",
],
"Rebeca": [
  "Rebeca collage.png",
  "Rebeca portrait.jpg",
  "Rebeca side to side.png",
],

"Rebeca Chocolate": [
  "Rebeca Chocolate collage.png",
    "Rebeca Chocolate portrait.png",
    "Rebeca Chocolate side to side.png"
],

"Paola": [
    "Paola collage.png",
    "Paola portrait.jpg",
    "Paola side to side.png"
],

"Paola Chocolate": [
    "Paola Chocolate collage.png",
    "Paola Chocolate portrait.png",
    "Paola Chocolate side to side.png"
],

"Paulet Oro Rosado": [
    "Paulet Oro Rosado collage.png",
    "Paulet Oro Rosado portrait.jpg",
    "Paulet Oro Rosado side to side.png"
],

"Isabel": [
  "Isabel Collage.png",
  "Isabel Portrait.png",
  "Isabel side to side.png",
],

"Luna": [
  "Luna Collage.png",
  "Luna Portrait.png",
  "Luna side to side.png",
],

"Keli Grande": [
  "Keli Grande Collage.png",
  "Keli Grande Portrate.png",
  "Keli Grande 2.png"
],

"Sobre": [
  "Sobre Collage.png",
  "Sobre Portrait.png",
  "Sobre 1.png",
],

"Arely Dorada": [
  "Arely Beige Embossed Leather Handbag Collage.png",
  "Side-by-Side Arely Dorada Portrait.png",
  "Arely_tono_dorado.png"
],
  
"Arely Azul Marino": [
  "Arely Azul Marino Leather Handbag Showcase.png",
  "Arely Azul Marino (2).png",
  "Arely Azul Marino.png"
  ],
  
"Arely Oscura": [
    "Arely en oscuro.png",
    "Studio Diptych with Arely Oscuro Handbag.png",
    "Arely Black Leather Bag Collage.png"
],
     
"Arely Oscura de Broche": [
  "Arely Oscura de Broche collage.png",
  "Arely Oscura de Broche portrait.jpg",
  "Arely Oscura de Broche side to side.png"
],

"Cloe": [
  "Cloe Teal Embossed Leather Bag Collage.png",
  "Cloe Teal Embossed Handbag Style Showcase.png",
  "Cloe Teal Embossed Floral Handbag.png"
],
    "Cloe Chocolate": [
        "Cloe Chocolate Embossed Brown Purse.png",
        "Cloe Brown Leather Artisan Bag.png",
        "Side-by-Side Cloe Chocolate Portrait.png"
    ],
    "Cloe Gris": [
        "Cloe Gray Embossed Leather Bag Collage.png",
        "Cloe Gris  Floral Clutch.png",
        "Side-by-Side Cloe Gris Portraits.png"
    ],

    "Cloe Ladrillo": [
        "Cloe Ladrillo collage.png",
        "Cloe Ladrillo portrait.jpg",
        "Cloe Ladrillo side to side.png"
    ],

    "Michel": [
        "Michel Pink Embossed Leather Handbag.png",
        "Michel rosa con toques dorados.png",
        "Studio Portrait With Michel Handbag.png"
    ],
    "Keli Rosa": [
  "Keli rosa.png",
  "Keli rosa2.png",
  "Keli Rosa Leather Handbag Collage.png"
],
    "Keli Azul": [
  "Keli azul.png",
  "Keli azul2.png",
  "Keli Azul Leather Handbag Showcase.png"
],
    "Jackie": [
        "Jacqui Fuchsia Handbag Showcase.png",
        "Jacqui Fuchsia Handbag Style Diptych.png",
        "Jacqui en Fushia (1).png"
    ],
    "Dafne": [
  "Dafne.png",
  "Dafne2.png",
  "Dafne Collage.png"
],
"Grecia": [
  "Grecia2.png",
  "Grecia4.png",
  "Grecia Collage.png"
],
"Juli": [
  "Juli.png",
  "Juli2.png",
  "Juli3.png"
],

"Perla": [
  "Perla side to side.png",
  "Perla portrait.png",
  "Perla Collage.png"
],

"Dania": [
  "Dania portrait.png",
  "Dania_ Collage.png",
  "Dania1.png"
],

"Bolsa Vaqueta": [
  "Bolsa Vaqueta Portrait.png",
    "Bolsa Vaqueta Collage.png",
    "Bolsa Vaqueta side to side.png"
],

"Briana Oscura": [
  "Briana Oscura Collage.png",
  "Briana Oscura Portrait.png",
  "Briana Oscura side to side.png"
],

"Fernanda Oscura": [
  "Fernanda Oscura Collage.png",
  "Fernanda Oscura Portrait.png",
  "Fernanda Oscura side to side.png"
],

"Lucia": [
  "Lucia Collage.png",
  "Lucia portrait.png",
  "Lucia side to side.png"
],

"Paloma Azul Mezclilla": [
  "Paloma Azul Mezclilla Collage.png",
  "Paloma azul mezclilla portrait.png",
  "Paloma azul mezclilla side to side.png"
],

"Rocio Azul con Dorado": [
  "Rocío azul con dorado Collage.png",
  "Rocio azul con dorado portrait.png",
  "Rocio azul con dorado side to side.png"
],

"Rocio Oscuro": [
  "Rocio Oscuro Collage.png",
  "Rocio Oscuro Portrait.png",
  "Rocio oscuro side to side.png"
],

"Sobre 2": [
  "Sobre 2 Collage.png",
  "Sobre 2 Portrait.png",
  "Sobre 2 side to side.png"
],

"Paloma Oscura": [
    "Paloma Oscura Collage.png",
    "Paloma oscura portrait.png",
    "Paloma oscura side to side.png"
],

"Carterón Dafne Gris": [
    "Carteron Dafne Gris Collage.png",
    "Carteron Dafne gris portrait.png",
    "Carteron Dafne gris side to side.png"
],

"Paulet Guinda": [
    "Paulet Guinda collage.png",
    "Paulet Guinda portrait.png",
    "Paulet Guinda side to side.png"
],

"Paulet Oscura": [
    "Paulet Oscura collage.png",
    "Paulet Oscura portrait.png",
    "Paulet Oscura side to side.png"
],

"Isabel Oscura": [
    "Isabel Oscura Collage.png",
    "Isabel Oscura portrait.png",
    "Isabel Oscura side to side.png"
],

"Isabel Azul Mezclilla": [
    "Isabel Azul Mezclilla collage.png",
    "Isabel Azul Mezclilla portrait.png",
    "Isabel Azul Mezclilla side to side.png"
],

"Letty": [
    "Letty collage.png",
    "Letty portrait.png",
    "Letty side to side.png"
],

"Rebeca Oscura": [
    "Rebeca Oscura collage.png",
    "Rebeca Oscura portrait.png",
    "Rebeca Oscura side to side.png"
],

"Irazu Vino": [
    "Irazu Vino collage.png",
    "Irazu Vino portrait.png",
    "Irazu Vino side to side.png"
],

"Irazu Oscura": [
    "Irazu Oscura collage.png",
    "Irazu Oscura portrait.png",
    "Irazu Oscura side to side.png"
],

"Irazu Roja": [
    "Irazu Roja collage.png",
    "Irazu Roja portrait.jpg",
    "Irazu Roja side to side.png"
],

"Elisa Flother": [
    "Elisa Flother Collage.png",
    "Elisa Flother portrait.png",
    "Elisa Flother side to side.png"
],

"Dominica Roja": [
    "Dominica Roja collage.png",
    "Dominica Roja portrait.jpg",
    "Dominica Roja side to side.png"
],

"Dominica Rosita": [
    "Dominica Rosita collage.png",
    "Dominica Rosita portrait.jpg",
    "Dominica Rosita side to side.png"
],

"Monse": [
    "Monse collage.png",
    "Monse portrait.jpg",
    "Monse side to side.png"
],

"Giselle Chocolate": [
    "Giselle Chocolate collage.png",
    "Giselle Chocolate portrait.jpg",
    "Giselle Chocolate side to side.png"
],

"Luz Gris en Piel Graso": [
    "Luz Gris en Piel Graso collage.png",
    "Luz Gris en Piel Graso portrait.png",
    "Luz Gris en Piel Graso side to side.png"
],

"Luz Cafe Claro en Piel Graso": [
    "Luz Cafe Claro en Piel Graso Collage.png",
    "Luz Cafe Claro en Piel Graso portrait.png",
    "Luz Cafe Claro en Piel Graso side to side.png"
],

"Luz Cafe Oscuro en Piel Graso": [
    "Luz Cafe Oscuro en Piel Graso collage.png",
    "Luz Cafe Oscuro en Piel Graso portrait.png",
    "Luz Cafe Oscuro en Piel Graso side to side.png"
],

"Cartera Yare Gris Chocolate": [
    "Cartera Yare Gris Chocolate collage.png",
    "Cartera Yare Gris Chocolate portrait.png"
],

"Cartera Yare Blanco con Oscuro": [
    "Cartera Yare Blanco con Oscuro collage.png",
    "Cartera Yare Blanco con Oscuro portrait.png"
],

"Cartera Yare Oscura Flother": [
    "Cartera Yare Oscura Flother collage.png",
    "Cartera Yare Oscura Flother portrait.png"
],

"Cartera Lulu Chocolate Flother": [
    "Cartera Lulu Chocolate Flother collage.png",
    "Cartera Lulu Chocolate Flother portrait.png"
],

"Cartera Lulu Miel Oscura Flother": [
    "Cartera Lulu Miel Oscura Flother collage.png",
    "Cartera Lulu Miel Oscura Flother portrait.png"
],

"Valeria": [
  "Valeria Collage.png",
  "Valeria Portrait.png",
  "Valeria side to side.png"
],

"Carteron Dafne Chocolate": [
  "Carteron Dafne Chocolate Collage.png",
  "Carteron Dafne Chocolate Portrait.png",
  "Carteron Dafne Chocolate side to side.png"
],

"Carteron Dafne Gris Oscuro": [
  "Carteron Dafne Gris Oscuro Collage.png",
  "Carteron Dafne Gris Oscuro Portrait.png",
  "Carteron Dafne Gris Oscuro side to side.png"
],

"Carolina con pelo de res": [
    "Carolina con pelo de res Collage.png",
    "Carolina con pelo de res portrait.png",
    "Carolina con pelon de res side to side.png",
],

"Carolina Oscura con Bronze": [
    "Carolina oscura con bronze collage.png",
    "Carolina oscura con bronze portrait.png",
    "Carolina oscura con bronze side to side.png",
],

"Jenny Oscura": [
    "Jenny oscura collage.png",
    "Jenny oscura portrait.png",
    "Jenny oscura side to side.png",
],

"Keli en Piel de Víbora": [
    "Keli en piel de vibora collage.png",
    "Keli en piel de vibora portrait.png",
    "Keli en piel de vibora side to side.png",
],

"Keli Oscura": [
    "Keli oscura collage.png",
    "Keli oscura portrait.png",
    "Keli oscura side to side.png",
],

"Keli Roja": [
    "Keli roja collage.png",
    "Keli roja portrait.png",
    "Keli roja side to side.png",
],

"Mayte en Graso con Pelo de Res": [
    "Mayte en graso con pelo de res collage.png",
    "Mayte en graso con pelo de res portrait.png",
    "Mayte en graso con pelo de res side to side.png",
],

"Nataly Oscura": [
    "Nataly oscura collage.png",
    "Nataly oscura portrait.png",
    "Nataly oscura side to side.png",
],

"Regina": [
    "Regina collage.png",
    "Regina portrait.png",
    "Regina side to side.png",
],

"Rocío en Flother Rosa": [
    "Rocio en flother rosa collage.png",
    "Rocio en flother rosa portrait.png",
    "Rocio en flother rosa side to side.png",
],

"Samanta Oscura": [
    "Samanta oscura collage.png",
    "Samanta oscura portrait.png",
    "Samanta oscura side to side.png",
],

"Sofi2": [
    "Sofi2 collage.png",
    "Sofi2 portrait.png",
    "Sofi2 side to side.png",
],

"Michelle": [
  "Michelle collage.png",
  "Michelle portrait.png",
  "Michelle side to side.png",
],

"Daisy": [
  "Daisy collage.png",
  "Daisy portrait.png",
  "Daisy side to side.png",
],

"Nataly beige": [
  "Nataly beige collage.png",
  "Nataly beige portrait.png",
  "Nataly beige side to side.png"
],

"Damiana": [
  "Damiana collage.png",
  "Damiana portrait.png",
  "Damiana side to side.png"
],

"Renata chocolate": [
  "Renata collage.png",
  "Renata portrait.png",
  "Renata side to side.png"
],

"Keli rosita": [
  "Keli rosita collage.png",
  "Keli rosita portrait.png",
  "Keli rosita side to side.png"
],

"Ruby Chocolate con Dorado": [
    "Ruby collage.png",
    "Ruby portrait.jpg",
    "Ruby side to side.png"
],

"Mia Pelo de Res": [
    "Mia Pelo de Res collage.png",
    "Mia Pelo de Res portrait.jpg",
    "Mia Pelo de Res side to side.png"
],

"Rocio Chocolate": [
    "Rocio Chocolate collage.png",
    "Rocio Chocolate portrait.jpg",
    "Rocio Chocolate side to side.png"
],

"Rocio Roja": [
    "Rocio Roja collage.png",
    "Rocio Roja portrait.jpg",
    "Rocio Roja side to side.png"
],

"Rocio Verde": [
    "Rocio Verde collage.png",
    "Rocio Verde portrait.jpg",
    "Rocio Verde side to side.png"
],

"Damiana Gris Claro": [
    "Damiana Gris Claro collage.png",
    "Damiana Gris Claro portrait.jpg",
    "Damiana Gris Claro side to side.png"
],

"Damiana Gris Oscuro": [
    "Damiana Gris Oscuro collage.png",
    "Damiana Gris Oscuro portrait.jpg",
    "Damiana Gris Oscuro side to side.png"
],

"Mily Roja": [
    "Mily Roja collage.png",
    "Mily Roja portrait.jpg",
    "Mily Roja side to side.png"
],

"Mily Oscura": [
    "Mily Oscura collage.png",
    "Mily Oscura portrait.jpg",
    "Mily Oscura side to side.png"
],

"Cartera Dafne Azul": [
    "Cartera Dafne Azul collage.png",
    "Cartera Dafne Azul portrait.jpg",
    "Cartera Dafne Azul side to side.png"
],

"Cartera Dafne Chocolate": [
    "Cartera Dafne Chocolate collage.png",
    "Cartera Dafne Chocolate portrait.jpg",
    "Cartera Dafne Chocolate side to side.png"
],

"Cartera Dafne Oscura": [
    "Cartera Dafne Oscura1 collage.png",
    "Cartera Dafne Oscura1 portrait.jpg",
    "Cartera Dafne Oscura1 side to side.png"
],

"Cartera Yare Cafesita": [
    "Cartera Yare Cafesita collage.png",
    "Cartera Yare Cafesita portrait.jpg"
],

"Cartera Yare Oscura Graso": [
    "Cartera Yare Oscura collage.png",
    "Cartera Yare Oscura portrait.jpg"
],

"Cartera Yare Café Claro": [
    "Cartera Yare Cafe Claro collage.png",
    "Cartera Yare Cafe Claro portrait.png"
],

"Cartera Yare Guinda": [
    "Cartera Yare Guinda collage.png",
    "Cartera Yare Guinda portrait.jpg"
],

"Cartera Nicol Roja": [
    "Cartera Nicol Roja collage.png",
    "Cartera Nicol Roja portrait.jpg"
],

"Cartera Nicol Aqua": [
    "Cartera Nicol Aqua collage.png",
    "Cartera Nicol Aqua portrait.jpg"
],

"Cartera Aranza": [
    "Cartera Aranza collage.png",
    "Cartera Aranza portrait.jpg"
],

"Camila oscura": [
  "Camila oscura collage.png",
  "Camila oscura portrait.png",
  "Camila oscura side to side.png"
],

"Camila chocolate": [
  "Camila chocolate collage.png",
  "Camila chocolate portrait.png",
  "Camila chocolate side to side.png"
],

"Cartera Estefy": [
  "Cartera Estefy collage.png",
  "Cartera Estefy portrait.png",
  "Cartera Estefy side to side.png"
],

"Cartera Estefy Laminada": [
  "Cartera Estefy Laminada collage.png",
  "Cartera Estefy Laminada portrait.jpg",
  "Cartera Estefy Laminada side to side.png"
]

};

let galeriaAnteriormenteEnfocado = null;

function abrirGaleria(boton) {
    const articulo = boton.closest("article");
    const nombre = boton.dataset.galeria;
    const principal = articulo.querySelector("img").getAttribute("src");
    const fotos = [principal, ...(fotosAdicionales[nombre] || []).map(archivo => "images/" + archivo)];
    if (!fotos.length) return;
    galeriaAnteriormenteEnfocado = boton;
    let indice = 0;

    const fondo = document.createElement("div");
    fondo.className = "galeria-fondo";
    fondo.setAttribute("role", "presentation");
    const panel = document.createElement("div");
    panel.className = "galeria-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", nombreVisibleProductoNuevo(nombre));
    const titulo = document.createElement("h2");
    titulo.textContent = nombreVisibleProductoNuevo(nombre);
    const cerrar = document.createElement("button");
    cerrar.className = "galeria-cerrar";
    cerrar.type = "button";
    cerrar.setAttribute("aria-label", idiomaActual === "en" ? "Close gallery" : "Cerrar galería");
    cerrar.textContent = "✕";
    const imagen = document.createElement("img");
    imagen.className = "galeria-imagen";
    const controles = document.createElement("div");
    controles.className = "galeria-controles";
    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.textContent = "❮";
    anterior.setAttribute("aria-label", idiomaActual === "en" ? "Previous photo" : "Foto anterior");
    const contador = document.createElement("span");
    contador.setAttribute("aria-live", "polite");
    const siguiente = document.createElement("button");
    siguiente.type = "button";
    siguiente.textContent = "❯";
    siguiente.setAttribute("aria-label", idiomaActual === "en" ? "Next photo" : "Siguiente foto");

    function actualizarFoto() {
        imagen.src = fotos[indice];
        imagen.alt = nombreVisibleProductoNuevo(nombre) + " — " + (indice + 1) + "/" + fotos.length;
        contador.textContent = (indice + 1) + " / " + fotos.length;
    }
    function cerrarGaleria() {
        document.removeEventListener("keydown", manejarTeclas);
        fondo.remove();
        document.body.style.overflow = "";
        galeriaAnteriormenteEnfocado?.focus();
    }
    function manejarTeclas(evento) {
        if (evento.key === "Escape") cerrarGaleria();
        if (evento.key === "ArrowLeft") { indice = (indice - 1 + fotos.length) % fotos.length; actualizarFoto(); }
        if (evento.key === "ArrowRight") { indice = (indice + 1) % fotos.length; actualizarFoto(); }
        if (evento.key === "Tab") {
            const botones = [cerrar, anterior, siguiente];
            const actual = botones.indexOf(document.activeElement);
            if (evento.shiftKey && actual <= 0) { evento.preventDefault(); siguiente.focus(); }
            else if (!evento.shiftKey && actual === 2) { evento.preventDefault(); cerrar.focus(); }
        }
    }
    anterior.onclick = () => { indice = (indice - 1 + fotos.length) % fotos.length; actualizarFoto(); };
    siguiente.onclick = () => { indice = (indice + 1) % fotos.length; actualizarFoto(); };
    cerrar.onclick = cerrarGaleria;
    fondo.onclick = evento => { if (evento.target === fondo) cerrarGaleria(); };
    controles.append(anterior, contador, siguiente);
    panel.append(cerrar, titulo, imagen, controles);
    fondo.append(panel);
    document.body.append(fondo);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", manejarTeclas);
    actualizarFoto();
    cerrar.focus();
}

document.querySelectorAll(".ver-mas-fotos").forEach(boton => {
  boton.addEventListener("click", function () {
    abrirGaleria(this);
  });
});
// ===== INITIALIZE PROMOTIONAL PRICES =====
mostrarPreciosPromocion();

// ===== AUTOMATIC PROMOTION EXPIRATION =====
let estadoPromocionAnterior = promocionActiva();

setInterval(function () {
    const estadoActual = promocionActiva();

    if (estadoActual !== estadoPromocionAnterior) {
        estadoPromocionAnterior = estadoActual;
        mostrarPreciosPromocion();
        mostrarBannerPromocion();
        actualizarCarrito();
    }
}, 1000);

// ===== BILINGUAL PROMOTION BANNER =====

    function mostrarBannerPromocion() {
    const banner = document.getElementById("banner-promocion");

    if (!banner) {
        return;
    }

    banner.hidden = !promocionActiva();

    const ingles = idiomaActual === "en";
    const promoImage = banner.querySelector("img");
    if (promoImage) {
        promoImage.alt = ingles
            ? "Jackie's Boutique Christmas Eve promotion: 10% off"
            : "Promoción navideña de Jackie's Boutique: 10% de descuento";
    }

    document.getElementById("promocion-titulo").textContent =
        ingles
            ? "🎄 Last-Minute Christmas Sale 🎄"
            : "🎄 ¡Venta navideña de último momento! 🎄";

    document.getElementById("promocion-descuento").textContent =
        ingles ? "OFF" : "DE DESCUENTO";

    document.getElementById("promocion-fechas").textContent =
        ingles
            ? "TODAY ONLY, DECEMBER 24 UNTIL 11:59 PM CST"
            : "SOLO HOY, 24 DE DICIEMBRE HASTA LAS 11:59 PM CST";

    document.getElementById("promocion-mensaje").textContent =
        ingles
            ? "Find that special last-minute Christmas gift."
            : "Encuentra ese regalo especial de último momento.";

    document.getElementById("promocion-condiciones").textContent =
        ingles
            ? "Valid on available handbags and wallets. Excludes previous layaways, taxes and shipping. Cannot be combined with other promotions. While supplies last."
            : "Válido en bolsas y carteras disponibles. No aplica a apartados anteriores, impuestos ni envío. No acumulable con otras promociones. Hasta agotar existencias.";
}

mostrarBannerPromocion();