export default function About() {
  return (
    <main className="about-page">
      <article className="about-copy">
        <h1>About me</h1>
        <p>
          I'm a passionate, self-taught IT specialist with a strong interest in infrastructure automation, Linux and building reliable systems.
          Outside of technology, I enjoy photography as a way of self-expression and creative outlet.
          All of the images shown in the gallery section have been captured by me and reflect random, fleeting moments from my life.
          I hope you enjoy them at least half as much as I do.
        </p>
        <h2>Technical details</h2>
        <p>
          This website serves as a practical demonstration of a fully functional deployment running on self-provisioned and self-managed infrastructure.
          It demonstrates practical skills in infrastructure provisioning, automation and application deployment using tools such as Terraform, Ansible, Docker Compose, Kubernetes, Argo CD and more.
          The website is load-balanced across cloud-hosted and self-hosted instances. TLS termination is done with Caddy while unencrypted traffic between the reverse proxy and web server is routed through WireGuard.
        </p>
        <h2>Cookies</h2>
        <p>
          This website uses cookies to make sessions sticky, preventing unnecessary switching between backend instances. This cookie is required for proper functioning of the website and contains no tracking information.
        </p>
      </article>
    </main>
  );
}
