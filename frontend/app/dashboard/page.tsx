import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import MetricsChart from "@/components/MetricsChart";
import PodTable from "@/components/PodTable";

export default function Dashboard() {

  return (

    <div style={{display:"flex"}}>

      <Sidebar />

      <div style={{
        padding:"20px",
        width:"100%"
      }}>

        <h1>Multi-Cluster Kubernetes Dashboard</h1>

        <p>Cloud Native DevOps Infrastructure Management System</p>

        <div style={{
  display:"flex",
  gap:"20px",
  marginTop:"20px",
  marginBottom:"20px",
  flexWrap:"wrap"
}}>

  <StatCard title="Clusters" value="2" />

  <StatCard title="Running Pods" value="12" />

  <StatCard title="Active Nodes" value="4" />

  <StatCard title="CPU Usage" value="45%" />

</div>

        <hr />

        <h2>Cluster Status</h2>

        <p>Cluster 1 : Running</p>

        <p>Cluster 2 : Running</p>

        <hr />

        <h2>Running Pods</h2>

        <ul>
          <li>frontend-pod</li>
          <li>backend-pod</li>
          <li>monitoring-pod</li>
        </ul>

        <hr />

        <h2>Infrastructure Metrics</h2>
        <MetricsChart />

        <p>CPU Usage : 45%</p>

        <p>Memory Usage : 60%</p>
        <PodTable />

      </div>

    </div>

  );

}