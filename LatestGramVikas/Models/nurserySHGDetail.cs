using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class nurserySHGDetail : commonClass, ICommon
    {

        public int shgId { get; set; }
        public int nurseryId { get; set; }
        public int outletId { get; set; }
        public string shgName { get; set; }
        public string noOfMembers { get; set; }
        public string adhyakshName { get; set; }
        public string adhyakshMobile { get; set; }
        public string sachivName { get; set; }
        public string sachivMobile { get; set; }
        public string treasureName { get; set; }
        public string treasureMobile { get; set; }
        public string acNo { get; set; }
        public string bankName { get; set; }
        public string bankBranch { get; set; }
        public string bankIFSC { get; set; }

        public DataSet getDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("nurserySHGDetailSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@shgId", this.shgId);
                da.SelectCommand.Parameters.AddWithValue("@outletId", this.outletId);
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
                SqlCommand cmd = new SqlCommand("districtMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@shgId", this.shgId);
                cmd.Parameters.AddWithValue("@nurseryId", this.nurseryId);
                cmd.Parameters.AddWithValue("@outletId", this.outletId);
                cmd.Parameters.AddWithValue("@shgName", this.shgName);
                cmd.Parameters.AddWithValue("@noOfMembers", this.noOfMembers);
                cmd.Parameters.AddWithValue("@adhyakshName", this.adhyakshName);
                cmd.Parameters.AddWithValue("@adhyakshMobile", this.adhyakshMobile);
                cmd.Parameters.AddWithValue("@sachivName", this.sachivName);
                cmd.Parameters.AddWithValue("@sachivMobile", this.sachivMobile);
                cmd.Parameters.AddWithValue("@treasureName", this.treasureName);
                cmd.Parameters.AddWithValue("@treasureMobile", this.treasureMobile);
                cmd.Parameters.AddWithValue("@acNo", this.acNo);
                cmd.Parameters.AddWithValue("@bankName", this.bankName);
                cmd.Parameters.AddWithValue("@bankBranch", this.bankBranch);
                cmd.Parameters.AddWithValue("@bankIFSC", this.bankIFSC);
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
                    this.shgName = dr["shgName"].ToString();
                    this.noOfMembers = dr["noOfMembers"].ToString();
                    this.adhyakshName = dr["adhyakshName"].ToString();
                    this.adhyakshMobile = dr["adhyakshMobile"].ToString();
                    this.sachivName = dr["sachivName"].ToString();
                    this.sachivMobile = dr["sachivMobile"].ToString();
                    this.treasureName = dr["treasureName"].ToString();
                    this.treasureMobile = dr["treasureMobile"].ToString();
                    this.acNo = dr["acNo"].ToString();
                    this.bankName = dr["bankName"].ToString();
                    this.bankBranch = dr["bankBranch"].ToString();
                    this.bankIFSC = dr["bankIFSC"].ToString();
                    this.shgId = Convert.ToInt32(dr["shgId"].ToString());
                    this.nurseryId = Convert.ToInt32(dr["nurseryId"].ToString());
                    this.outletId = Convert.ToInt32(dr["outletId"].ToString());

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