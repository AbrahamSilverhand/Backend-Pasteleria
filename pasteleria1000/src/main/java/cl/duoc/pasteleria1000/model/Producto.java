package cl.duoc.pasteleria1000.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "productos")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Producto {

    @Id
    @Schema(description = "Código único del producto", example = "PAS001")
    private String codigo;

    @Schema(description = "Nombre del producto", example = "Cheesecake")
    private String nombre;

    @Schema(description = "Categoría del producto", example = "Tortas")
    private String categoria;

    @Schema(description = "Precio del producto", example = "12990")
    private Integer precio;

    @Schema(description = "Descripción del producto", example = "Cheesecake cremoso artesanal.")
    private String descripcion;

    @Schema(description = "URL de la imagen del producto", example = "/img/cheesecake.png")
    private String imagenUrl;

    @Schema(description = "Cantidad en stock", example = "15")
    private Integer stock;}

