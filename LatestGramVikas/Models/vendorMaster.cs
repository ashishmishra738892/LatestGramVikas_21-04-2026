using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class vendorMaster : commonClass, ICommon
    {
       public int vendorId { get; set;}
       public int projectId        {get; set;}
       public string vendorName { get; set;}
        public int workTypeId { get; set; }
        public string vendorType { get; set; }
        public string vendorAdhar { get; set; }
        public string vendorMobile { get; set; }
        public string vendorPan { get; set; }
        public string vendorGst { get; set; }
        public string vendorEmail { get; set; }
        public string vendorApplicantCategory { get; set; }
        public string vendorSecurityMoney { get; set; }
        public string vendorLastThreeYearsDetails { get; set; }
        public string vendorFirmName { get; set; }
        public string vendorFirmDescription { get; set; }
        public string vendorFirmAddress { get; set; }
        public string vendorDepartment { get; set; }
        public string vendorDepartmentCategory { get; set; }
        public string vendorValidityPeriod { get; set; }

     
        public string key { get; set; }
        public string hash { get; set; }
        public string txnid { get; set; }
        public string status { get; set; }
        public string amount { get; set; }
        public string firstname { get; set; }
        public string email { get; set; }
        public string phone { get; set; }
        public string productinfo { get; set; }
        public string surl { get; set; }
        public string furl { get; set; }      
        public string feeType { get; set; }     
        public string requestId { get; set; }
        public string lastname { get; set; }
        public string curl { get; set; }
        public string address1 { get; set; }
        public string address2 { get; set; }
        public string city { get; set; }
        public string state { get; set; }
        public string country { get; set; }
        public string zipcode { get; set; }

        public string PRN { get; set; }
        public string BID { get; set; }
        public string AMT { get; set; }
        public string PID { get; set; }
        public string TXNDATETIME { get; set; }
        public string RRN { get; set; }




        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("vendorMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@vendorMobile", this.vendorMobile);
                da.SelectCommand.Parameters.AddWithValue("@vendorId", this.vendorId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);               
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);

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
                SqlCommand cmd = new SqlCommand("vendorMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@vendorId", this.vendorId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@workTypeId", this.workTypeId);
                
                cmd.Parameters.AddWithValue("@vendorName", this.vendorName);
                cmd.Parameters.AddWithValue("@vendorType", vendorType);
                cmd.Parameters.AddWithValue("@vendorAdhar", this.vendorAdhar);
                cmd.Parameters.AddWithValue("@vendorPan", this.vendorPan);
                cmd.Parameters.AddWithValue("@vendorGst", this.vendorGst);
                cmd.Parameters.AddWithValue("@vendorMobile", this.vendorMobile);                
                cmd.Parameters.AddWithValue("@vendorEmail", this.vendorEmail);
                cmd.Parameters.AddWithValue("@vendorApplicantCategory", this.vendorApplicantCategory);
                cmd.Parameters.AddWithValue("@vendorSecurityMoney", this.vendorSecurityMoney);
                cmd.Parameters.AddWithValue("@vendorLastThreeYearsDetails", this.vendorLastThreeYearsDetails);
                cmd.Parameters.AddWithValue("@vendorFirmName", this.vendorFirmName);
                cmd.Parameters.AddWithValue("@vendorFirmDescription", this.vendorFirmDescription);
                cmd.Parameters.AddWithValue("@vendorFirmAddress", this.vendorFirmAddress);
                cmd.Parameters.AddWithValue("@vendorDepartment", this.vendorDepartment);
                cmd.Parameters.AddWithValue("@vendorDepartmentCategory", this.vendorDepartmentCategory);
                cmd.Parameters.AddWithValue("@vendorValidityPeriod", this.vendorValidityPeriod);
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
                    this.vendorName = dr["vendorName"].ToString();
                    this.vendorGst = dr["vendorGst"].ToString();
                    this.vendorValidityPeriod = dr["vendorValidityPeriod"].ToString();
                    this.vendorDepartmentCategory = dr["vendorDepartmentCategory"].ToString();
                    this.vendorDepartment = dr["vendorDepartment"].ToString();
                    this.vendorFirmAddress = dr["vendorFirmAddress"].ToString();
                    this.vendorFirmDescription = dr["vendorFirmDescription"].ToString();
                    this.vendorFirmName = dr["vendorFirmName"].ToString();
                    this.vendorLastThreeYearsDetails = dr["vendorLastThreeYearsDetails"].ToString();
                    this.vendorSecurityMoney = dr["vendorSecurityMoney"].ToString();
                    this.vendorApplicantCategory = dr["vendorApplicantCategory"].ToString();
                    this.vendorPan = dr["vendorPan"].ToString(); 
                    this.vendorMobile = dr["vendorMobile"].ToString();
                    this.vendorEmail = dr["vendorEmail"].ToString();
                    this.vendorType = (dr["vendorType"].ToString());
                    this.vendorAdhar =(dr["vendorAdhar"].ToString());
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.vendorId = Convert.ToInt32(dr["vendorId"].ToString());
                    this.workTypeId= Convert.ToInt32(dr["workTypeId"].ToString());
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