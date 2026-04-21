using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class plaCodeMaster : commonClass, ICommon
    {
public int plaCodeId   {get;set;}
public int districtId  {get;set;}
public int projectId   {get;set;}
public string plaCode     {get;set;}
public string headCode    {get;set;}
public string treaCode    {get;set;}
public string schemeCode  {get;set;}
public int yearId      {get;set;}
public string yearName    {get;set;}
public string ddoCode { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("plaCodeMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@plaCodeId", this.plaCodeId);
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
                SqlCommand cmd = new SqlCommand("plaCodeMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@plaCodeId", this.plaCodeId);               
                cmd.Parameters.AddWithValue("@treaCode", this.treaCode);
                cmd.Parameters.AddWithValue("@plaCode", this.plaCode);
                cmd.Parameters.AddWithValue("@headCode", this.headCode);
                cmd.Parameters.AddWithValue("@ddoCode", this.ddoCode);
                cmd.Parameters.AddWithValue("@yearId", this.yearId);
                cmd.Parameters.AddWithValue("@schemeCode", this.schemeCode);
                cmd.Parameters.AddWithValue("@yearName", this.yearName);              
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
                    this.plaCode = dr["plaCode"].ToString();
                    this.yearName = dr["yearName"].ToString();
                    this.ddoCode = dr["ddoCode"].ToString();
                    this.treaCode = dr["treaCode"].ToString();
                    this.headCode = dr["headCode"].ToString();
                    this.schemeCode = dr["schemeCode"].ToString();
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.districtId  = Convert.ToInt32(dr["districtId"].ToString());
                    this.plaCodeId = Convert.ToInt32(dr["plaCodeId"].ToString());
                    this.yearId = Convert.ToInt32(dr["yearId"].ToString());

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