import com.sun.net.httpserver.SimpleFileServer;
import java.net.InetSocketAddress;
import java.nio.file.Path;

/** Muestra el portafolio en http://localhost:8080 (requiere JDK 18 o superior). */
public class ServidorPortafolio {
    public static void main(String[] args) {
        var direccion = new InetSocketAddress("127.0.0.1", 8080);
        var carpeta = Path.of("").toAbsolutePath();
        SimpleFileServer.createFileServer(direccion, carpeta, SimpleFileServer.OutputLevel.INFO).start();
        System.out.println("Portafolio en http://localhost:8080");
    }
}
