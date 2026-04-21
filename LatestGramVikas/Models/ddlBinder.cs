using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;

namespace GramVikas.Models
{
    public class ddlBinder : commonClass
    {
        public ddlBinder()
        {
            divisionId = -1;
            circleId = -1;
            districtId = -1;
            companyId = -1;
            zoneId = -1;
            wardId = -1;
            seatId = -1;
            electionYearId = -1;
        }
        public  long id { get; set; }
        public long companyId { get; set; }
        public long projectId { get; set; }
        public int circleId { get; set; }
        public int districtId { get; set; }

        public int seatId { get; set; }
        public int electionYearId { get; set; }

        public int designationId { get; set; }
        public int divisionId { get; set; }
        public int wardId { get; set; }
        public int bastiId { get; set; }
        public int zoneId { get; set; }
        public int yearId { get; set; }
        public int seatTypeId { get; set; }
        public int yearTypeId { get; set; }
        public string value { get; set; }

        public string typeId { get; set; }


        public DataSet getDataSet()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("dropdownBinderSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                
            
                da.SelectCommand.Parameters.AddWithValue("@companyId", this.companyId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);
                da.SelectCommand.Parameters.AddWithValue("@userName", this.createdBy);                
                da.SelectCommand.Parameters.AddWithValue("@designationId", this.designationId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@divisionId", this.divisionId);
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@wardId", this.wardId);
                da.SelectCommand.Parameters.AddWithValue("@bastiId", this.bastiId);
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                da.SelectCommand.Parameters.AddWithValue("@seatTypeId", this.seatTypeId);
                da.SelectCommand.Parameters.AddWithValue("@yearTypeId", this.yearTypeId);
                da.SelectCommand.Parameters.AddWithValue("@seatId", this.seatId);
                da.SelectCommand.Parameters.AddWithValue("@typeId", this.typeId);
                da.SelectCommand.Parameters.AddWithValue("@electionYearId", this.electionYearId);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                DataSet ds = new DataSet();
                da.Fill(ds);
                return ds;
            }
        }
        public List<ddlBinder> getDataToBind()
        {
            DataSet ds = getDataSet();
            List<ddlBinder> ls = new List<ddlBinder>();
            if(ds.Tables.Count>0)
            { 
            if (ds.Tables[0].Rows.Count > 0)
            { 
                foreach (DataRow dr in ds.Tables[0].Rows)
                {
                    ddlBinder obj = new ddlBinder();
                    obj.id = Convert.ToInt64(dr["id"].ToString());
                    obj.value =dr["value"].ToString();
                    ls.Add(obj);
                }
            }
            }
            return ls;
        }

        public List<ddlBinder> getDropDownMenu()
        {
            DataSet ds = getDataSet();
            List<ddlBinder> ls = new List<ddlBinder>();
            if (ds.Tables[0].Rows.Count > 0)
            {
                foreach (DataRow dr in ds.Tables[0].Rows)
                {
                    ddlBinder obj = new ddlBinder();
                    obj.id = Convert.ToInt64(dr["id"].ToString());
                    obj.value = dr["value"].ToString();                    
                  
                    ls.Add(obj);
                }
            }
            return ls;
        }




       
    }

}