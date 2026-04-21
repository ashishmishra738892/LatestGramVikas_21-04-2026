using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class officeMaster : commonClass, ICommon
    {
        public int officeId { get; set; }
        public int divisionId      {get; set;}
        public int districtId { get; set; }
        public int projectId        {get; set;}
        public int circleId { get; set; }
        public int zoneId { get; set; }
        public string officeName     {get; set;}
        public string officeAddress { get; set; }
        public string officeMobile { get; set; }
        public string officeEmail { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("officeMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@officeId", this.officeId);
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
                SqlCommand cmd = new SqlCommand("officeMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@divisionId", this.divisionId);
                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@circleId", this.circleId);
                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                cmd.Parameters.AddWithValue("@officeId", this.officeId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@officeName", this.officeName);
                cmd.Parameters.AddWithValue("@officeAddress", this.officeAddress);
                cmd.Parameters.AddWithValue("@officeMobile", this.officeMobile);
                cmd.Parameters.AddWithValue("@officeEmail", this.officeEmail);
                cmd.Parameters.AddWithValue("@createdBy", this.createdBy);
                cmd.Parameters.AddWithValue("@ipAddress", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddress", this.mcAddress);
                cmd.Parameters.AddWithValue("@optMode", this.optMode);               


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
                    this.officeName = dr["officeName"].ToString();
                    this.officeAddress = dr["officeAddress"].ToString();
                    this.officeMobile = dr["officeMobile"].ToString();
                    this.officeEmail = dr["officeEmail"].ToString();
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.divisionId = Convert.ToInt32(dr["divisionId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString());
                    this.circleId = Convert.ToInt32(dr["circleId"].ToString());
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.officeId = Convert.ToInt32(dr["officeId"].ToString());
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