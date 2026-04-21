using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class companyMaster : commonClass, ICommon
    {
        public int id { get; set; }
        public string name { get; set; }
        public string descriptions { get; set; }
        public string addressDetail { get; set; }
        public int outletsAllowed { get; set; }
        public bool isActive { get; set; }

        public DataSet getDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("companyMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@id", this.id);
                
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
                SqlCommand cmd = new SqlCommand("companyMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@id", this.id);
                cmd.Parameters.AddWithValue("@name", this.name);
                cmd.Parameters.AddWithValue("@descriptions", this.descriptions);
                cmd.Parameters.AddWithValue("@addressDetail", this.addressDetail);
                cmd.Parameters.AddWithValue("@outletsAllowed", this.outletsAllowed);
                cmd.Parameters.AddWithValue("@isActive", this.isActive);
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
                    this.id =Convert.ToInt32( dr["id"].ToString());
                    this.name = dr["name"].ToString();
                    this.descriptions = dr["descriptions"].ToString();
                    this.outletsAllowed = Convert.ToInt32(dr["outletsAllowed"].ToString());
                    this.addressDetail = dr["addressDetail"].ToString();
                    this.isActive = Convert.ToBoolean(dr["isActive"].ToString());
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