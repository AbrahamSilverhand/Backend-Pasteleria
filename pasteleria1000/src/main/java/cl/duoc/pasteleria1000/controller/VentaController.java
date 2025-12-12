package cl.duoc.pasteleria1000.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import cl.duoc.pasteleria1000.model.Venta;
import cl.duoc.pasteleria1000.service.VentaService;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Compras", description = "Controlador para gestión de compras/ventas")
@RestController
@RequestMapping("/api/compras")
@CrossOrigin(origins = "*")
public class VentaController {

    @Autowired
    private VentaService ventaService;

    @Data
    public static class ItemRequest {
        private String codigoProducto;
        private String nombreProducto;
        private Integer cantidad;
        private Integer precioUnitario;
    }

    @Data
    public static class CompraRequest {
        private Integer total;
        private List<ItemRequest> items;
    }

    @Operation(
            summary = "Registrar una nueva compra",
            description = "Permite registrar una compra realizada por un usuario."
    )
    @PostMapping("/usuario/{idUsuario}")
    public Venta registrarCompra(
            @PathVariable Long idUsuario,
            @RequestBody CompraRequest request
    ) {
        return ventaService.registrarCompra(idUsuario, request);
    }

    @Operation(
            summary = "Obtener compras de un usuario",
            description = "Devuelve la lista de compras realizadas por un usuario."
    )
    @GetMapping("/usuario/{idUsuario}")
    public List<Venta> obtenerComprasUsuario(@PathVariable Long idUsuario) {
        return ventaService.obtenerComprasUsuario(idUsuario);
    }
}
