"""Simulador didático eGCX–NO–cGMP–PKG–titina.

No Mac, em um ambiente Python com numpy, scipy e matplotlib instalados:
    python3 simulador_egcx_icfep.py
Tempo e amplitudes em unidades arbitrárias. As taxas são ilustrativas.
"""
import matplotlib.pyplot as plt
import numpy as np
from scipy.integrate import solve_ivp


def sistema_microvascular(t, y, params):
    no, superoxido, cgmp, pkg, titina_p = y
    shear = params["shear"]
    egcx = params["egcx"]
    stress = params["ros_stress"]
    acoplada = shear * egcx * (1 - 0.5 * stress)
    desacoplada = 0.4 * shear * (1 - egcx) + 0.8 * stress
    consumo = 2.5 * no * superoxido
    return [
        1.8 * acoplada - consumo - 0.8 * no,
        1.2 * desacoplada - consumo - 0.9 * superoxido,
        1.6 * (1 - params["odq"]) * no + 0.5 * params["cnp"] - 0.7 * cgmp,
        1.2 * cgmp + params["rescue_pkg"] - 0.6 * pkg,
        1.5 * pkg * (1 - titina_p) - 0.4 * titina_p,
    ]


controle = dict(shear=1.0, egcx=1.0, ros_stress=0.1, odq=0.0, cnp=0.2, rescue_pkg=0.0)
degradado = dict(controle, egcx=0.2, ros_stress=0.75)
cenarios = {
    "Controle íntegro": controle,
    "Degradação + inflamação": degradado,
    "Controle + ODQ": dict(controle, odq=0.95),
    "Degradação + resgate": dict(degradado, rescue_pkg=0.7),
}


def simular(params):
    sol = solve_ivp(
        sistema_microvascular, (0, 15), [0.2, 0.1, 0.2, 0.2, 0.5],
        args=(params,), t_eval=np.linspace(0, 15, 300), rtol=1e-9, atol=1e-11,
    )
    if not sol.success:
        raise RuntimeError(sol.message)
    return sol


def main():
    fig, eixos = plt.subplots(1, 3, figsize=(14, 5))
    cores = ["#792444", "#aa5017", "#395797", "#07776b"]
    estilos = ["-", "--", ":", "-."]
    for (nome, params), cor, estilo in zip(cenarios.items(), cores, estilos):
        sol = simular(params)
        no, superoxido, _, pkg, titina_p = sol.y
        tensao = 1 + 1.8 * (1 - titina_p) + 0.6 * superoxido
        for eixo, serie in zip(eixos, [no, pkg, tensao]):
            eixo.plot(sol.t, serie, color=cor, linestyle=estilo, label=nome)
    for eixo, titulo in zip(eixos, ["NO• disponível", "Atividade de PKG", "Índice de tensão passiva"]):
        eixo.set(title=titulo, xlabel="Tempo (u.a.)", ylabel="Amplitude (u.a.)")
        eixo.grid(alpha=0.25)
    fig.legend(*eixos[0].get_legend_handles_labels(), loc="lower center", ncol=2)
    fig.tight_layout(rect=(0, 0.12, 1, 1))
    plt.show()


if __name__ == "__main__":
    main()
