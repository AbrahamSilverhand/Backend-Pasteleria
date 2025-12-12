package cl.duoc.pasteleria1000.config;

import cl.duoc.pasteleria1000.model.Producto;
import cl.duoc.pasteleria1000.repository.ProductoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoaderProductos {

    @Bean
    public CommandLineRunner initData(ProductoRepository repo) {
        return args -> {

            // Postres / Tortas
            insertarSiNoExiste(repo, new Producto("PAS001", "Brownie", "Postres", 2990,
                    "Brownie casero de chocolate.", "/img/brownie.png", 30));

            insertarSiNoExiste(repo, new Producto("PAS002", "Cheesecake", "Postres", 12990,
                    "Cheesecake cremoso artesanal.", "/img/cheesecake.png", 15));

            insertarSiNoExiste(repo, new Producto("PAS003", "Mousse de Chocolate", "Postres", 4990,
                    "Postre ligero de mousse de chocolate.", "/img/mousse-chocolate.png", 20));

            insertarSiNoExiste(repo, new Producto("PAS004", "Tiramisú Clásico", "Postres", 10990,
                    "Tiramisú italiano clásico.", "/img/tiramisu-clasico.png", 10));

            // Salados / Pan
            insertarSiNoExiste(repo, new Producto("PAS005", "Empanada", "Salados", 1990,
                    "Empanada tradicional recién horneada.", "/img/empanada.png", 50));

            insertarSiNoExiste(repo, new Producto("PAS006", "Pan Artesanal", "Panadería", 2590,
                    "Pan casero recién horneado.", "/img/pan.png", 25));

            // Galletas
            insertarSiNoExiste(repo, new Producto("PAS007", "Galletas", "Galletas", 2990,
                    "Galletas caseras surtidas.", "/img/galletas.png", 40));

            // Tortas
            insertarSiNoExiste(repo, new Producto("PAS008", "Tarta Santiago", "Tortas", 12990,
                    "Tarta tradicional de almendra.", "/img/tarta-santiago.png", 8));

            insertarSiNoExiste(repo, new Producto("PAS009", "Torta de Boda", "Tortas", 59990,
                    "Torta elegante para celebraciones.", "/img/torta-boda.png", 3));

            insertarSiNoExiste(repo, new Producto("PAS010", "Torta de Chocolate", "Tortas", 14990,
                    "Torta húmeda de chocolate.", "/img/torta-chocolate.png", 8));

            insertarSiNoExiste(repo, new Producto("PAS011", "Torta Circular Manjar", "Tortas", 15990,
                    "Torta circular rellena de manjar.", "/img/torta-circular-manjar.png", 6));

            insertarSiNoExiste(repo, new Producto("PAS012", "Torta Circular Vainilla", "Tortas", 14990,
                    "Torta circular sabor vainilla.", "/img/torta-circular-vainilla.png", 6));

            insertarSiNoExiste(repo, new Producto("PAS013", "Torta Cuadrada Chocolate", "Tortas", 16990,
                    "Torta cuadrada de chocolate.", "/img/torta-cuadrada-chocolate.png", 5));

            insertarSiNoExiste(repo, new Producto("PAS014", "Torta Cuadrada Frutas", "Tortas", 17990,
                    "Torta cuadrada con frutas.", "/img/torta-cuadrada-frutas.png", 5));

            insertarSiNoExiste(repo, new Producto("PAS015", "Torta Cumpleaños", "Tortas", 18990,
                    "Torta ideal para cumpleaños.", "/img/torta-cumpleaños.png", 5));

            insertarSiNoExiste(repo, new Producto("PAS016", "Torta Sin Azúcar Naranja", "Tortas", 17990,
                    "Torta sin azúcar sabor naranja.", "/img/torta-sinazucar-naranja.png", 4));

            System.out.println("➡ Productos de Pastelería cargados correctamente.");
        };
    }

    private void insertarSiNoExiste(ProductoRepository repo, Producto p) {
        if (!repo.existsById(p.getCodigo())) {
            repo.save(p);
            System.out.println("Producto creado: " + p.getNombre());
        }
    }
}
