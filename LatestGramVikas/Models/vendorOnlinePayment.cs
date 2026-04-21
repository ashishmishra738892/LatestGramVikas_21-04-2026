using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class vendorOnlinePayment : commonClass, ICommon
    {
       public string vendorId { get; set;}
        public int vendorOnlinePaymentId { get; set; }
public int projectId { get; set; }
public string order_id { get; set; }
public string tracking_id { get; set; }
public string bank_ref_no { get; set; }
public string order_status { get; set; }
public string failure_message { get; set; }
public string payment_mode { get; set; }
public string status_code { get; set; }
public string status_message { get; set; }
public string currency { get; set; }
public string amount { get; set; }
public string billing_name { get; set; }
public string merchant_param1 { get; set; }
public string vault { get; set; }
public string merchant_param2 { get; set; }
public string merchant_param3 { get; set; }
public string merchant_param4 { get; set; }
public string merchant_param5 { get; set; }
public string mer_amount { get; set; }
public string retry { get; set; }
public string eci_value { get; set; }
public string response_code { get; set; }
public string trans_date { get; set; }
public string bin_country { get; set; }



        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("upt_vendorMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@trackingId", this.tracking_id);
                da.SelectCommand.Parameters.AddWithValue("@vendorId", this.vendorId);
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
                SqlCommand cmd = new SqlCommand("upt_vendorOnlinePaymentSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@vendorId", this.vendorId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@vendorOnlinePaymentId", this.vendorOnlinePaymentId);
                cmd.Parameters.AddWithValue("@order_id", order_id);
                cmd.Parameters.AddWithValue("@tracking_id", this.tracking_id);
                cmd.Parameters.AddWithValue("@bank_ref_no", this.bank_ref_no);
                cmd.Parameters.AddWithValue("@order_status", this.order_status);
                cmd.Parameters.AddWithValue("@failure_message", this.failure_message);                
                cmd.Parameters.AddWithValue("@payment_mode", this.payment_mode);
                cmd.Parameters.AddWithValue("@status_code", this.status_code);
                cmd.Parameters.AddWithValue("@status_message", this.status_message);
                cmd.Parameters.AddWithValue("@currency", this.currency);
                cmd.Parameters.AddWithValue("@amount", this.amount);
                cmd.Parameters.AddWithValue("@billing_name", this.billing_name);
                cmd.Parameters.AddWithValue("@merchant_param1", this.merchant_param1);
                cmd.Parameters.AddWithValue("@merchant_param2", this.merchant_param2);
                cmd.Parameters.AddWithValue("@merchant_param3", this.merchant_param3);
                cmd.Parameters.AddWithValue("@merchant_param4", this.merchant_param4);
                cmd.Parameters.AddWithValue("@merchant_param5", this.merchant_param5);
                cmd.Parameters.AddWithValue("@vault", this.vault);
                cmd.Parameters.AddWithValue("@retry", this.retry);
                cmd.Parameters.AddWithValue("@mer_amount", this.mer_amount);
                cmd.Parameters.AddWithValue("@eci_value", this.eci_value);
                cmd.Parameters.AddWithValue("@response_code", this.response_code);
                cmd.Parameters.AddWithValue("@trans_date", this.trans_date);
                cmd.Parameters.AddWithValue("@bin_country", this.bin_country);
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
                 
                    this.projectId = 1;
                    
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