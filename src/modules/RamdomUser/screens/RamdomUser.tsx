
// Importamos el componente de botón unificado y el hook unificado para manejar usuarios
import { UserButton } from '../components/UserButton';
import { useUsuario } from '../hooks/useRamdomUser';

/**
 * Componente principal que muestra un usuario aleatorio
 * Permite cargar y refrescar usuarios desde la API de RandomUser
 */
const RamdomUser = () => {
    // Hook unificado que maneja el estado del usuario y la lógica de fetching
    // Retorna: usuario (datos del usuario), cargando (estado de carga), fetchUser (función para refrescar)
    const { usuario, cargando, fetchUser } = useUsuario();

    return (
        <div>
            {/* Título principal de la aplicación */}
            <h1>👤 Usuario aleatorio</h1>
            
            {/* Renderizado condicional basado en el estado de carga */}
            {cargando ? (
                // Muestra mensaje de carga mientras se obtienen los datos
                <p>Cargando...</p>
            ) : !usuario ? (
                // Muestra mensaje de error si no se pudo cargar el usuario
                <p>No se pudo cargar el usuario.</p>
            ) : (
                // Contenido principal cuando el usuario está cargado exitosamente
                <div className='flex flex-col items-center justify-center h-screen'>
                    {/* Contenedor para la información del usuario */}
                    <div>
                        {/* Imagen de perfil del usuario con estilo circular */}
                        <img
                            src={usuario.picture.large}
                            alt="Usuario"
                            style={{ borderRadius: '50%' }} 
                        />
                        
                        {/* Nombre completo del usuario */}
                        <h2>{usuario.name.first} {usuario.name.last}</h2>
                        
                        {/* Email del usuario */}
                        <p>{usuario.email}</p>
                        
                        {/* País de origen del usuario */}
                        <p>{usuario.location.country}</p>
                        
                        {/* Botón para obtener un nuevo usuario aleatorio */}
                        {/* Props:
                            - onRefresh: función que se ejecuta al hacer clic
                            - cargando: estado de carga para deshabilitar el botón
                            - variant: estilo verde para diferenciarlo
                            - children: texto personalizado del botón
                        */}
                        <UserButton 
                            onRefresh={fetchUser} 
                            cargando={cargando}
                            variant="green"
                            children="Obtener Nuevo Usuario"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

// Exportamos el componente como default para poder importarlo en otros archivos
export default RamdomUser;
