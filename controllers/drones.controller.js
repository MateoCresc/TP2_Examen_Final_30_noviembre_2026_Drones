// Controlador de Drones: solo traduce HTTP ↔ casos de uso.
export const makeDronesController = (useCases) => ({
  // POST /drones → 201 si el dron es nuevo, 200 si se actualizó, 400 con { guardado: false } si no es válido.
  reportar: async (req, res) => {
    const { guardado, alerta, creado } = await useCases.reportarUbicacion(req.body);

    if (!guardado) {
      return res.status(400).json({ guardado: false });
    }
    return res.status(creado ? 201 : 200).json({ guardado, alerta });
  },
});

export default makeDronesController;
