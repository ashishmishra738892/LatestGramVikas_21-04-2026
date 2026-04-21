using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class projectDetail : commonClass
    {
        public int projectId { get; set; }
        public int companyId { get; set; }       
        public string name { get; set; }
        public string parentId { get; set; }
        
        public string nickName { get; set; }
        public string descriptions { get; set; }
        public string addressDetail { get; set; }       
        public bool isActive { get; set; }
        public int roleID { get; set; }        
        public bool showLogo { get; set; }
        public string logoPath { get; set; }        
        public int timeZoneId { get; set; }       
        public string logoWidth { get; set; }
        public string logoHieght { get; set; }
        public decimal maxSupply { get; set; }
        public decimal totalSupply { get; set; }


        public DataSet getDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("projectDetailSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@companyId", this.companyId);
                da.SelectCommand.Parameters.AddWithValue("@parentId", this.parentId);
                
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);
                DataSet ds = new DataSet();
                da.Fill(ds);
                return ds;
            }
        }

        public void save( out string message)
        {
            string connectionString = conClass.connectString;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("projectDetailSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@projectId", this.projectId);          
                cmd.Parameters.AddWithValue("@companyId", this.companyId);
                cmd.Parameters.AddWithValue("@name", this.name);
                cmd.Parameters.AddWithValue("@nickName", this.nickName);
                cmd.Parameters.AddWithValue("@descriptions", this.descriptions);
                cmd.Parameters.AddWithValue("@addressDetail", this.addressDetail);                
                cmd.Parameters.AddWithValue("@isActive", this.isActive);               
                cmd.Parameters.AddWithValue("@logoPath", this.logoPath);
                cmd.Parameters.AddWithValue("@roleID", this.roleID); 
                cmd.Parameters.AddWithValue("@createdBy", this.createdBy);
                cmd.Parameters.AddWithValue("@ipAddress", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddress", this.mcAddress);
                cmd.Parameters.AddWithValue("@optMode", this.optMode);                
                cmd.Parameters.AddWithValue("@showLogo", this.showLogo);              
                cmd.Parameters.AddWithValue("@logoWidth", this.logoWidth);
                cmd.Parameters.AddWithValue("@logoHieght", this.logoHieght);
                cmd.Parameters.AddWithValue("@timezoneid", this.timeZoneId);
                cmd.Parameters.AddWithValue("@totalSupply", this.totalSupply);
                cmd.Parameters.AddWithValue("@maxSupply", this.maxSupply);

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
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());                    
                    this.companyId = Convert.ToInt32(dr["companyId"].ToString());
                    this.name = dr["name"].ToString();                    
                    this.descriptions = dr["descriptions"].ToString();
                    this.nickName = dr["nickName"].ToString();                    
                    this.isActive= Convert.ToBoolean(dr["isActive"].ToString());
                    this.addressDetail = dr["addressDetail"].ToString(); 
                    this.timeZoneId = Convert.ToInt32(dr["timeZoneId"].ToString());                    
                    this.logoPath= dr["logoPath"].ToString();
                    this.showLogo= Convert.ToBoolean(dr["showLogo"].ToString());
                    this.logoWidth= dr["logoWidth"].ToString();
                    this.logoHieght = dr["logoHieght"].ToString();
                    this.totalSupply = Convert.ToDecimal(dr["totalSupply"].ToString());
                    this.maxSupply = Convert.ToDecimal(dr["maxSupply"].ToString());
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