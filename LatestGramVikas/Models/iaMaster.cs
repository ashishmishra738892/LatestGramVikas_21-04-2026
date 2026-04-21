using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Reflection;
using System.Web;
using System.Web.Caching;

namespace GramVikas.Models
{
    public class iaMaster : commonClass, ICommon
    {
        public int iaID { get; set;}
        public string UserNamee { get; set; }
        public string Password { get; set; }
        public string iaName { get; set;}
        public int roleId { get; set; }
        public int districtId { get; set; }
        public int ttId { get; set; }
        public int companyId { get; set; }
        public int financialYearId { get; set; }
        public int projectId { get; set; }        
        public bool isCompanyUser { get; set; } 
        public bool isActive { get; set; }
        public string bankName { get; set; } 
        public string bankAccountNo { get; set; }
        public string bankIfsc { get; set; }
        public string addr1 { get; set; }
        public string addr2 { get; set; }
        public string addr3 { get; set; }
        public string mobile { get; set; }
        public string email { get; set; }
        public string benType { get; set; }
        public string batchId { get; set; }
        public string cause { get; set; }
        public string result { get; set; }
        public string remark { get; set; }
        public string responseCode { get; set; }
        public bool isUpdatedOnKoshagar { get; set; }
        public DateTime UpdatedOnKoshagar { get; set; }
        public string BeneficiaryNameInEnglish { get; set; }
        public string BeneficiaryNameInBank { get; set; }
        public string benfId { get; set; }
        public bool isPla { get; set; }
        public string PLACode { get; set; }
        public string HeadCode { get; set; }
        public string ddoCode { get; set; }
        public string treaCode { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("iaMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;

                da.SelectCommand.Parameters.AddWithValue("@iaID", this.iaID);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@financialYearId", this.financialYearId);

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
                SqlCommand cmd = new SqlCommand("iaMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@iaID", this.iaID);               
                cmd.Parameters.AddWithValue("@iaName", this.iaName);
                cmd.Parameters.AddWithValue("@UserName", this.UserNamee);
                cmd.Parameters.AddWithValue("@Password", this.Password);
                cmd.Parameters.AddWithValue("@roleId", this.roleId);          
                cmd.Parameters.AddWithValue("@projectId", this.projectId);              
                cmd.Parameters.AddWithValue("@isActive", this.isActive);
                cmd.Parameters.AddWithValue("@optMode", this.optMode);
                cmd.Parameters.AddWithValue("@createdBy", this.createdBy);
                cmd.Parameters.AddWithValue("@responseCode", this.responseCode);
                cmd.Parameters.AddWithValue("@bankIfsc", this.bankIfsc);
                cmd.Parameters.AddWithValue("@bankName", this.bankName);
                cmd.Parameters.AddWithValue("@bankAccountNo", this.bankAccountNo);
                cmd.Parameters.AddWithValue("@batchId", this.batchId);
                cmd.Parameters.AddWithValue("@addr1", this.addr1);
                cmd.Parameters.AddWithValue("@mobile", this.mobile);
                cmd.Parameters.AddWithValue("@email", this.email);
                cmd.Parameters.AddWithValue("@benType","2");
                cmd.Parameters.AddWithValue("@remark", this.remark);
                cmd.Parameters.AddWithValue("@BeneficiaryNameInBank", this.BeneficiaryNameInBank);
                cmd.Parameters.AddWithValue("@BeneficiaryNameInEnglish", this.BeneficiaryNameInEnglish);
                cmd.Parameters.AddWithValue("@benfId", this.benfId);
                cmd.Parameters.AddWithValue("@financialYearId", this.financialYearId);
                cmd.Parameters.AddWithValue("@isPla", this.isPla);
                cmd.Parameters.AddWithValue("@ttId", this.ttId);
                cmd.Parameters.AddWithValue("@PLACode", this.PLACode);
                cmd.Parameters.AddWithValue("@HeadCode", this.HeadCode);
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
                    this.iaID = Convert.ToInt32(dr["iaID"].ToString());
                    this.financialYearId = Convert.ToInt32(dr["financialYearId"].ToString());
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());
                    this.roleId = Convert.ToInt32(dr["roleId"].ToString());
                    this.iaName = dr["iaName"].ToString();
                    this.UserNamee= dr["UserName"].ToString();
                    this.isActive = Convert.ToBoolean(dr["isActive"].ToString());
                    this.isUpdatedOnKoshagar = Convert.ToBoolean(dr["isUpdatedOnKoshagar"].ToString());
                    this.UpdatedOnKoshagar = dr["UpdatedOnKoshagar"].ToString() != "" ? Convert.ToDateTime(dr["UpdatedOnKoshagar"].ToString()) : this.UpdatedOnKoshagar;
                    this.bankName = dr["bankName"].ToString();
                    this.bankAccountNo = dr["bankAccountNo"].ToString();
                    this.bankIfsc = dr["bankIfsc"].ToString();
                    this.addr1 = dr["addr1"].ToString();
                    this.addr2 = dr["addr2"].ToString();
                    this.addr3 = dr["addr3"].ToString();
                    this.mobile = dr["mobile"].ToString();
                    this.email = dr["email"].ToString();
                    this.benType = dr["benType"].ToString();
                    this.batchId = dr["batchId"].ToString();
                    this.BeneficiaryNameInBank = dr["BeneficiaryNameInBank"].ToString();
                    this.BeneficiaryNameInEnglish = dr["BeneficiaryNameInEnglish"].ToString();
                    this.benfId = dr["benfId"].ToString();
                    this.PLACode = dr["PLACode"].ToString();
                    this.HeadCode = dr["HeadCode"].ToString();
                    this.ddoCode = dr["ddoCode"].ToString();
                    this.treaCode = dr["treaCode"].ToString();
                    this.isPla = Convert.ToBoolean(dr["isPla"].ToString());
                    this.ttId = Convert.ToInt32(dr["ttId"].ToString());
                    this.createdBy = (dr["createdBy"].ToString());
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