using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class wardMaster : commonClass, ICommon
    {
       public int divisionId      {get; set;}
        public int districtId { get; set; }
        public int projectId        {get; set;}
        public int wardId { get; set; }
        public int zoneId { get; set; }
        public string wardName     {get; set;}
        public string wardNo { get; set; }
        public string typeId { get; set; }
        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("wardMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@username", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@divisionId", this.divisionId);
                da.SelectCommand.Parameters.AddWithValue("@wardId", this.wardId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);               
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);


                DataSet ds = new DataSet();
                da.Fill(ds);
                return ds;
            }
        }

        public void save(out string message)
        {
            string connectionString = conClass.connectString;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("wardMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@divisionId", this.divisionId);
                cmd.Parameters.AddWithValue("@districtId", this.districtId);               
                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@wardName", this.wardName);
                cmd.Parameters.AddWithValue("@wardId", this.wardId);
                cmd.Parameters.AddWithValue("@wardNo", this.wardNo);
                cmd.Parameters.AddWithValue("@createdBy", this.createdBy);
                cmd.Parameters.AddWithValue("@ipAddress", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddress", this.mcAddress);
                cmd.Parameters.AddWithValue("@optMode", this.optMode);
                cmd.Parameters.AddWithValue("@typeId", this.typeId);

                cmd.Parameters.Add("@msg", System.Data.SqlDbType.NVarChar, 250);
                cmd.Parameters["@msg"].Direction = ParameterDirection.Output;
                 
                con.Open();
                cmd.ExecuteNonQuery();

                message = cmd.Parameters["@msg"].Value.ToString();
                 
            }
        }

        public bool getObject()
        {
           
            DataSet ds = new DataSet();
            ds = getDataSet();
            if (ds.Tables.Count > 0)
            {
                if (ds.Tables[0].Rows.Count > 0)
                {
                    DataRow dr = ds.Tables[0].Rows[0];
                    this.wardNo = dr["wardNo"].ToString();
                    this.typeId = dr["typeId"].ToString();
                    this.wardName = dr["wardName"].ToString();
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.divisionId = Convert.ToInt32(dr["divisionId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString());                    
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.wardId = Convert.ToInt32(dr["wardId"].ToString());
                    return true;
                }
                else
                {
                    return false;
                }
            }
            else
            {
                return false;
            }
        }

       
    }
}