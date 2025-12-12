package cl.duoc.pasteleria1000.config;

import cl.duoc.pasteleria1000.model.Usuario;
import cl.duoc.pasteleria1000.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    public void run(String... args) {

        final String adminEmail = "admin@pasteleria1000.cl";

        try {
            // ✅ Si ya existe un admin con ese email, no lo crea
            if (usuarioRepository.existsByEmail(adminEmail)) {
                System.out.println("Admin ya existe (" + adminEmail + "), no se vuelve a crear.");
                return;
            }

            Usuario admin = new Usuario();
            admin.setNombre("Admin Pastelería 1000 Sabores");
            admin.setEmail(adminEmail);
            admin.setPassword("admin123");
            admin.setEdad(30);

            // ✅ Usa el rol que tu app reconoce
            admin.setRol("ADMIN"); // si te da error aquí, abajo te dejo alternativa

            usuarioRepository.save(admin);

            System.out.println("Usuario administrador creado automáticamente: " + adminEmail);

        } catch (Exception e) {
            System.out.println("Error creando admin: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
