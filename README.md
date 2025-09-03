# MillionFullStack

MillionFullStack es una aplicación web fullstack que utiliza **Next.js** para el frontend y **.NET 8** con **MongoDB** para el backend y la base de datos. El proyecto está preparado para ejecutarse fácilmente usando **Docker** y **docker-compose**.

## Estructura del Proyecto

```
MillionFullStack/
│
├── docker-compose.yml
├── mongo-init.js
├── database/
│   └── ... (archivos de datos de MongoDB)
├── million-front/
│   └── ... (aplicación frontend Next.js)
├── MillionBack/
│   ├── API/
│   │   └── API.csproj
│   ├── Core/
│   │   └── Core.csproj
│   ├── Infrastructure/
│   │   └── Infrastructure.csproj
│   ├── Services/
│   │   └── Services.csproj
│   └── ... (código backend)
```

## Tecnologías Utilizadas

- **Frontend:** [Next.js](https://nextjs.org), [React](https://react.dev), [TailwindCSS](https://tailwindcss.com), [MUI](https://mui.com/)
- **Backend:** [.NET 8](https://dotnet.microsoft.com/en-us/download/dotnet/8.0), [MongoDB.Driver](https://mongodb.github.io/mongo-csharp-driver/)
- **Base de datos:** [MongoDB](https://www.mongodb.com/)
- **Contenedores:** [Docker](https://www.docker.com/), [docker-compose](https://docs.docker.com/compose/)

## Requisitos Previos

- Tener instalado [Docker](https://docs.docker.com/get-docker/)
- Tener instalado [docker-compose](https://docs.docker.com/compose/install/)

## Ejecución con Docker

1. **Clona el repositorio:**

   ```sh
   git clone https://github.com/brayan0428/million-fullstack.git
   cd million-fullstack
   ```

2. **Compilar y levantar los servicios con docker-compose:**

   ```sh
   docker-compose up --build
   ```

   Esto iniciará tres servicios:
   - **mongodb:** Base de datos MongoDB, con persistencia de datos en la carpeta `database/`.
   - **million-backend:** API backend en .NET 8, expuesta en el puerto `7090`.
   - **million-frontend:** Aplicación Next.js, expuesta en el puerto `3000`.

3. **Accede a la aplicación:**

   - **Frontend:** [http://localhost:3000](http://localhost:3000)
   - **Backend/API:** [http://localhost:7090/api](http://localhost:7090/api)
   - **MongoDB:** [mongodb://localhost:27017](mongodb://localhost:27017)

## Personalización

- Puedes modificar la configuración de la base de datos en `mongo-init.js`.
- El frontend está en [`million-front`](million-front/README.md) y el backend en [`MillionBack`](MillionBack/).

## Scripts Útiles

- **Frontend:**
  - `npm run dev` - Ejecuta Next.js en modo desarrollo.
  - `npm run build` - Compila la aplicación para producción.
  - `npm run lint` - Ejecuta ESLint.

- **Backend:**
  - Compila y ejecuta usando los comandos de .NET (`dotnet build`, `dotnet run`).

## Notas

- Los datos de MongoDB se almacenan en la carpeta `database/` para persistencia local.
- Puedes modificar los puertos en `docker-compose.yml` según tus necesidades.

## Recursos

- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación .NET](https://learn.microsoft.com/en-us/dotnet/)
- [Documentación MongoDB](https://www.mongodb.com/docs/)
- [Documentación Docker](https://docs.docker.com/)

---