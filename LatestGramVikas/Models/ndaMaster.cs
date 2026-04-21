using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class ndaMaster : commonClass, ICommon
    {
        public int projectId { get; set; }
        public long  ndaId    {get;set;}
        public string mobile { get; set; }
        public string email { get; set; }
        public int zoneId { get; set; }
        public int userId { get; set; }
        public int districtId { get; set; }
        public int seatTypeId { get; set; }

        public int  seatId        {get;set;}
public int nodalDistrictId  {get;set;}
public int financialYearId  {get;set;}
public int electionYearId   {get;set;}
public string vidhayakName     {get;set;}


        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("ndaMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@ndaId", this.ndaId);
                da.SelectCommand.Parameters.AddWithValue("@seatId", this.seatId);
                da.SelectCommand.Parameters.AddWithValue("@nodalDistrictId", this.nodalDistrictId);
                da.SelectCommand.Parameters.AddWithValue("@financialYearId", this.financialYearId);
                da.SelectCommand.Parameters.AddWithValue("@electionYearId", this.electionYearId);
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
                SqlCommand cmd = new SqlCommand("ndaMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@seatId", this.seatId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@ndaId", this.ndaId);

                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@seatTypeId", this.seatTypeId);
                cmd.Parameters.AddWithValue("@mobile", this.mobile);
                cmd.Parameters.AddWithValue("@email", this.email);
                cmd.Parameters.AddWithValue("@nodalDistrictId", this.nodalDistrictId);
                cmd.Parameters.AddWithValue("@financialYearId", this.financialYearId);
                cmd.Parameters.AddWithValue("@electionYearId", this.electionYearId);
                cmd.Parameters.AddWithValue("@vidhayakName", this.vidhayakName);
                cmd.Parameters.AddWithValue("@userId", this.userId);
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
                    this.vidhayakName = dr["vidhayakName"].ToString();
                    this.mobile = dr["mobile"].ToString();
                    this.email = dr["email"].ToString();
                    this.ndaId = Convert.ToInt64(dr["ndaId"].ToString());
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString());
                    this.seatTypeId = Convert.ToInt32(dr["seatTypeId"].ToString());
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.seatId = Convert.ToInt32(dr["seatId"].ToString());
                    this.nodalDistrictId = Convert.ToInt32(dr["nodalDistrictId"].ToString());
                    this.financialYearId = Convert.ToInt32(dr["financialYearId"].ToString());
                    this.electionYearId = Convert.ToInt32(dr["electionYearId"].ToString());
                    this.userId = Convert.ToInt32(dr["userId"].ToString());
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