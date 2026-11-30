export const makeDronesController = (useCases) => ({
  reportar: async (req, res) => {
    const { guardado, alerta, creado } = await useCases.reportarUbicacion(req.body);

    if (!guardado) {
      return res.status(400).json({ guardado: false });
    }
    return res.status(creado ? 201 : 200).json({ guardado, alerta });
  },

  listar: async (req, res) => {
    res.status(200).json(await useCases.listarDrones());
  },
});

export default makeDronesController;
