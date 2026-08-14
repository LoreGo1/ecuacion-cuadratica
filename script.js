function calcular() {

    let a = document.getElementById("a").value;
    let b = document.getElementById("b").value;
    let c = document.getElementById("c").value;

    let mensaje = document.getElementById("mensaje");
    let resultado = document.getElementById("resultado");

    mensaje.innerHTML = "";
    resultado.innerHTML = "";

    if (a == "" || b == "" || c == "") {
        mensaje.innerHTML = "Complete todos los campos.";
        return;
    }

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        mensaje.innerHTML = "Solo se permiten números.";
        return;
    }

    a = Number(a);
    b = Number(b);
    c = Number(c);

    if (a == 0) {
        mensaje.innerHTML = "El coeficiente A no puede ser cero.";
        return;
    }

    let d = b * b - 4 * a * c;

    if (d > 0) {

        let x1 = (-b + Math.sqrt(d)) / (2 * a);
        let x2 = (-b - Math.sqrt(d)) / (2 * a);

        resultado.innerHTML =
            "Discriminante: " + d +
            "<br><br>x₁ = " + x1.toFixed(2) +
            "<br>x₂ = " + x2.toFixed(2);

    } else if (d == 0) {

        let x = -b / (2 * a);

        resultado.innerHTML =
            "Discriminante: 0" +
            "<br><br>x = " + x.toFixed(2);

    } else {

        let real = -b / (2 * a);
        let imaginaria = Math.sqrt(-d) / Math.abs(2 * a);

        resultado.innerHTML =
            "La ecuación posee dos soluciones complejas." +
            "<br><br>x₁ = " + real.toFixed(2) +
            " + " + imaginaria.toFixed(2) + "i" +
            "<br>x₂ = " + real.toFixed(2) +
            " - " + imaginaria.toFixed(2) + "i";
    }
}
