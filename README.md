
---

# ✅ README para el BACKEND (Spring Boot + JWT + MySQL)

```md
# 🧁 Pasteleria1000 - Backend

Backend de la aplicación web **Pasteleria1000** desarrollado con **Spring Boot**.  
Expone una **API REST** con autenticación **JWT**, conexión a base de datos y operaciones CRUD.

---

## 📌 Funcionalidades principales
- Autenticación de usuarios (JWT)
- Gestión de usuarios y perfil
- Gestión de productos
- Gestión de ventas (si corresponde)
- Control de acceso por roles (usuario / admin)
- Documentación API (OpenAPI / Swagger si está habilitado)

---

## 🧰 Tecnologías
- Java 17+ (o la versión que uses)
- Spring Boot
- Spring Security + JWT
- Spring Data JPA (Repositorios)
- MySQL / MariaDB
- Maven

---

## 📁 Estructura general
- `controller/` : endpoints REST
- `service/` : lógica de negocio
- `repository/` : acceso a datos (JPA)
- `model/` : entidades (Producto, Usuario, Venta, etc.)
- `security/` : configuración de seguridad, filtros JWT
- `resources/application.properties` : configuración del proyecto

---

## ✅ Requisitos
- Java JDK 17+ (o tu versión)
- Maven (o usar `mvnw`)
- MySQL / MariaDB activo

---

## 🗄️ Configuración de Base de Datos

En `src/main/resources/application.properties` configura:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/pasteleria1000
spring.datasource.username=TU_USUARIO
spring.datasource.password=TU_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
