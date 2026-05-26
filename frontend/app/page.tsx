export default function Home() {
  return (
    <div style={{
      backgroundColor: "black",
      color: "white",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1>Multi-Cluster Kubernetes Dashboard</h1>

      <p>Cloud Native DevOps Infrastructure Management System</p>

      <br />

      <h2>Cluster Status</h2>

      <p>Cluster 1 : Running</p>
      <p>Cluster 2 : Running</p>

      <br />

      <h2>Running Pods</h2>

      <p>frontend-pod</p>
      <p>backend-pod</p>
      <p>monitoring-pod</p>

      <br />

      <h2>Infrastructure Metrics</h2>

      <p>CPU Usage : 45%</p>
      <p>Memory Usage : 60%</p>
    </div>
  );
}