"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function PodTable() {

  const [pods, setPods] = useState([]);

  useEffect(() => {

    axios
      .get("http://host.docker.internal:5000/pods")
      .then((response) => {

        setPods(response.data);

      });

  }, []);

  return (

    <div style={{marginTop:"30px"}}>

      <h2>Kubernetes Pods</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width:"100%",
          borderCollapse:"collapse"
        }}
      >

        <thead>

          <tr>
            <th>Pod Name</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {pods.map((pod,index)=>(

            <tr key={index}>

              <td>{pod.name}</td>

              <td>{pod.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}