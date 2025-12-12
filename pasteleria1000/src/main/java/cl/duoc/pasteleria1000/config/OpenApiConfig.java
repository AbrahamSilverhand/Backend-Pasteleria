package cl.duoc.pasteleria1000.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import io.swagger.v3.oas.annotations.servers.Server;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "PASTELERIA 1000 SABORES API",
                version = "1.0.0",
                description = """
                API REST de PASTELERIA 1000 SABORES.
                La API está documentada con Swagger para facilitar pruebas y mantenimiento.
                """,

                contact = @Contact(
                        name = "Github",
                        url = "https://github.com/"

                ),
                license = @License(
                        name = "Uso Académico DUOC UC",
                        url = "https://www.duoc.cl"
                )
        ),
        servers = {
                @Server(
                        description = "Servidor local Frontend",
                        url = "http://localhost:8080/"
                ),
        },
        security = {
                @SecurityRequirement(name = "bearerAuth")
        }
)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT"
)
public class OpenApiConfig {

}
