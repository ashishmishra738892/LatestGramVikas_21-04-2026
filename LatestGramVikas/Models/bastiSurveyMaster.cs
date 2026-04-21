using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class bastiSurveyMaster : commonClass, ICommon
    {
        public int zoneId { get; set; }
        public int districtId      {get; set;}
        public int divisionId { get; set; }       
        public int wardId { get; set; }
        public int bastiId { get; set; }
        public int projectId { get; set; }
        public int bastiSurveyId { get; set; }            
        public decimal bastiTotalPapulation { get; set; }
        public decimal bastiSCSTPapulation { get; set; }
        public int waterLineMarks { get; set; }
        public int roadLightMarks { get; set; }
        public int roadMarks { get; set; }
        public int naliMarks { get; set; }
        public int sevegLineMarks { get; set; }
        public int totalMarks { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("bastiSurveyMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@username", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@bastiSurveyId", this.bastiSurveyId);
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
                SqlCommand cmd = new SqlCommand("bastiSurveyMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@bastiSurveyId", this.bastiSurveyId);
                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@divisionId", this.divisionId);
                cmd.Parameters.AddWithValue("@wardId", this.wardId);
                cmd.Parameters.AddWithValue("@bastiId", this.bastiId);
                cmd.Parameters.AddWithValue("@bastiTotalPapulation", this.bastiTotalPapulation);
                cmd.Parameters.AddWithValue("@bastiSCSTPapulation", this.bastiSCSTPapulation);
                cmd.Parameters.AddWithValue("@waterLineMarks", this.waterLineMarks);
                cmd.Parameters.AddWithValue("@roadLightMarks", this.roadLightMarks);
                cmd.Parameters.AddWithValue("@roadMarks", this.roadMarks);
                cmd.Parameters.AddWithValue("@naliMarks", this.naliMarks);
                cmd.Parameters.AddWithValue("@sevegLineMarks", this.sevegLineMarks);
                cmd.Parameters.AddWithValue("@totalMarks", this.totalMarks);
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
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString());
                    this.divisionId = Convert.ToInt32(dr["divisionId"].ToString());
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.bastiSurveyId = Convert.ToInt32(dr["bastiSurveyId"].ToString());
                    this.bastiId = Convert.ToInt32(dr["bastiId"].ToString());
                    this.bastiTotalPapulation = Convert.ToDecimal(dr["bastiTotalPapulation"].ToString());
                    this.bastiSCSTPapulation = Convert.ToDecimal(dr["bastiSCSTPapulation"].ToString());                   
                    this.waterLineMarks = Convert.ToInt32(dr["waterLineMarks"].ToString());
                    this.roadLightMarks = Convert.ToInt32(dr["roadLightMarks"].ToString());
                    this.roadMarks = Convert.ToInt32(dr["roadMarks"].ToString());
                    this.naliMarks = Convert.ToInt32(dr["naliMarks"].ToString());
                    this.sevegLineMarks = Convert.ToInt32(dr["sevegLineMarks"].ToString());
                    this.totalMarks = Convert.ToInt32(dr["totalMarks"].ToString());
                    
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