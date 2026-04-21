using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace GramVikas.Models
{
    public class newWork : commonClass, ICommon
    {
        public int userId { get; set; }
        public int proposalId { get; set; }
        public int vidhayakZoneId { get; set; }
        public int vidhayakId { get; set; }
        public int vidhayakDistrictId { get; set; }
        public int vidhayakSeatTypeId { get; set; }
        public int vidhayakSeatId { get; set; }
        public string firstInstallmentTransctionId { get; set; }
        public int vidhayakElectionYearId { get; set; }
        public string vidhayakName { get; set; }
        public string billId { get; set; }
        public int nodalDistrictId { get; set; }
        public int zoneId { get; set; }
        public int districtId { get; set; }
        public int divisionId { get; set; }
        public long bastiId { get; set; }
        public long wardId { get; set; }
        public int projectId { get; set; }
        public int architectId { get; set; }
        public long workId { get; set; }
        public long workDocumentId { get; set; }
        public int documentId { get; set; }
        public int planId { get; set; }
        public int yearId { get; set; }
        public int seatTypeId { get; set; }
        public int electionYearId { get; set; }
        public int workTypeId { get; set; }
        public string workName { get; set; }
        public string fileName { get; set; }
        public string filePath { get; set; }
        public string requestId { get; set; }
        public decimal acceptedMoney { get; set; }
        public decimal financialAcceptedMoney { get; set; }
        public decimal firstEMIRecieved { get; set; }
        public string recentWorkSatus { get; set; }
        public string workOrderNo { get; set; }
        public decimal workCompletedPercentage { get; set; }
        public decimal financialWorkCompletedPercentage { get; set; }
        public DateTime anumodanDate { get; set; }
        public DateTime allotmentDate { get; set; }
        public DateTime sanctionedDate { get; set; }
        public DateTime dateOfStart { get; set; }
        public DateTime dateOfCompletion { get; set; }
        public DateTime proposedDate { get; set; }
        public int hqId { get; set; }
        public int IAId { get; set; }
        public int vendorId { get; set; }
        public string remarks { get; set; }
        public string guidDetail { get; set; }
        public string ctrl { get; set; }
        public string path { get; set; }
        public string currentStage { get; set; }
        public string beforePhoto { get; set; }
        public string progressPhoto1 { get; set; }
        public string progressPhoto2 { get; set; }
        public string progressPhoto3 { get; set; }
        public string afterPhoto { get; set; }
        public string applicationType { get; set; }
        public string referenceName { get; set; }
        public string wardName { get; set; }
        public string sambodhitMahanubhav { get; set; }
        public string qty { get; set; }
        public decimal proposedAmount { get; set; }
        public decimal proposedAmountByHQ { get; set; }
        public decimal bondAmount { get; set; }
        public decimal TotalRecievedAmount { get; set; }
        public decimal TotalPaidAmount { get; set; }
        public decimal firstInstallmentByShasan { get; set; }
        public decimal firstInstallmentByHQ { get; set; }
        public decimal centageByHQ { get; set; }
        public DataTable dsUploadDocuments { get; set; }
        public DataSet dsWorkDetails { get; set; }
        public string workDetails { get; set; }
        public string goNo { get; set; }
        public string goFile { get; set; }
        public string dprPath { get; set; }
        public string frstInstallmentLetterByHQ { get; set; }
        public string frstInstallmentLetterNoByHQ { get; set; }
        public DateTime goDate { get; set; }
        public DateTime firstInstallmentByHQOnDate { get; set; }
        public DateTime firstInstallmentByShasanOnDate { get; set; }
        public int tenderStatusId { get; set; }
        public string tenderStatus { get; set; }
        public string tenderRemark { get; set; }
        public decimal tenderAmount { get; set; }
        public DateTime workCompleteDateOfBond { get; set; }
        public string mouFile { get; set; }
        public string loaFile { get; set; }
        public bool isProposedByULB { get; set; }
        public bool isConfirmByDistrict { get; set; }
        public bool isConfirmByHQ { get; set; }
        public bool isConfirmByShasan { get; set; }
        public bool isDPRByDistrict { get; set; }
        public bool isDPRByHQ { get; set; }
        public bool isDPRByShasan { get; set; }
        public bool isDPRByPO { get; set; }
        public bool isGoUploadedByShasan { get; set; }
        public bool isFirstInstallmentByShasan { get; set; }
        public bool isFirstInstallmentByHQ { get; set; }
        public DateTime dateofApprovalOfDistrict { get; set; }
        public DateTime dateofApprovalOfHQ { get; set; }
        public string schemeType { get; set; }
        public DateTime dateofApprovalOfShasan { get; set; }
        public DateTime dateofDPRApprovalOfDistrict { get; set; }
        public DateTime dateofDPRApprovalOfHQ { get; set; }
        public DateTime dateofDPRApprovalOfShasan { get; set; }
        public DateTime dateoFApprovalDPRByPO { get; set; }
        public decimal firstInstallmentGivenAmountbyShasan { get; set; }
        public decimal firstInstallmentGivenByHQ { get; set; }
        public decimal firstInstallmentCentageByHQ { get; set; }
        public decimal firstInstallmentRecByDistrict { get; set; }
        public DateTime tenderStartDate { get; set; }
        public DateTime IAAssignedOn { get; set; }
        public DateTime tenderEndDate { get; set; }
        public decimal PaidAmountBySuda { get; set; }
        public decimal ExpenseAmountByDistrict { get; set; }

        public bool IsRequestedForSecondInstallmentByPO { get; set; }
        public DateTime RequestedForSecondInstallmentOn { get; set; }
        public string UCCertificate { get; set; }
        public string UCCertificate1 { get; set; }
        public decimal SecondInstallmentAmountByPO { get; set; }
        public bool IsRequestedForSecondInstallmentByDistrict { get; set; }
        public DateTime RequestedForSecondInstallmentOnByDistrict { get; set; }
        public decimal SecondInstallmentAmountByDistrict { get; set; }
        public bool IsRequestedForSecondInstallmentByHQ { get; set; }
        public DateTime SecondInstallmentOnByHQ { get; set; }
        public decimal SecondInstallmentAmountByHQ { get; set; }
        public bool IsRequestedForSecondInstallmentByShasan { get; set; }
        public DateTime SecondInstallmentOnByShasan { get; set; }
        public decimal SecondInstallmentAmountByShasan { get; set; }
        public string SecondInstallmentShasandeshNo { get; set; }
        public string SecondInstallmentShasandeshDoc { get; set; }
        public string hqRemark { get; set; }
        public string batchId { get; set; }
        public string responseCode { get; set; }
        public string response { get; set; }
        public string descriptionMsg { get; set; }
        public string utrNo { get; set; }
        public string token { get; set; }
        public string remark { get; set; }
        public string benfId  { get;set;}
        public string bankIfsc  { get;set;}
        public string bankAccountNo { get; set; }
        public int isntallmentNumber { get; set; }
        public DataTable dtBenf { get; set; }
        public string mbBook { get; set; }
        public decimal refundAmount {  get; set; }


        public bool isBillRequestedOnKoshagar { get; set; }
        public bool isFirstInstallmentReturnBill { get; set; }
        public bool isSecondBillRequestedOnKoshagar { get; set; }
        public string secondRequestId { get; set; }
        public string secondbatchId { get; set; }
        public string secondBillId { get; set; }
        public string Secondtoken { get; set; }
        public string secondInstallmentTransctionId { get; set; }
        public bool isSecondInstallmentReturnBill { get; set; }

        public string workBeforeImageUrl { get; set; }
        public string workBeforeRemark { get; set; }
        public string latitude { get; set; }
        public string longitude { get; set; }

        public DataSet getDataSet( )
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("workMasterSP_select", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@proposalId", this.proposalId);
                da.SelectCommand.Parameters.AddWithValue("@workId", this.workId);
                da.SelectCommand.Parameters.AddWithValue("@documentId", this.documentId);
                da.SelectCommand.Parameters.AddWithValue("@zoneId", this.zoneId);
                da.SelectCommand.Parameters.AddWithValue("@districtId", this.districtId);
                da.SelectCommand.Parameters.AddWithValue("@divisionId", this.divisionId);
                da.SelectCommand.Parameters.AddWithValue("@username", this.createdBy);               
                da.SelectCommand.Parameters.AddWithValue("@yearId", this.yearId);
                da.SelectCommand.Parameters.AddWithValue("@wardId", this.wardId);
                da.SelectCommand.Parameters.AddWithValue("@workTypeId", this.workTypeId);
                da.SelectCommand.Parameters.AddWithValue("@seatTypeId", this.seatTypeId);
                da.SelectCommand.Parameters.AddWithValue("@electionYearId", this.electionYearId);
                da.SelectCommand.Parameters.AddWithValue("@projectId", this.projectId);               
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);

                da.SelectCommand.Parameters.AddWithValue("@requestId", this.requestId);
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
                SqlCommand cmd = new SqlCommand("workMasterSP_crud", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@zoneId", this.zoneId);
                
                cmd.Parameters.AddWithValue("@proposalId", this.proposalId);
                cmd.Parameters.AddWithValue("@projectId", this.projectId);
                cmd.Parameters.AddWithValue("@workId", this.workId);
                cmd.Parameters.AddWithValue("@guidDetail", this.guidDetail);
                cmd.Parameters.AddWithValue("@ctrl", this.ctrl);
                cmd.Parameters.AddWithValue("@path", this.path);
                cmd.Parameters.AddWithValue("@qty", this.qty);
                cmd.Parameters.AddWithValue("@PaidAmountBySuda", this.PaidAmountBySuda);
                cmd.Parameters.AddWithValue("@ExpenseAmountByDistrict", this.ExpenseAmountByDistrict);
                cmd.Parameters.AddWithValue("@goNo", this.goNo);
                cmd.Parameters.AddWithValue("@IAId", this.IAId);
                cmd.Parameters.AddWithValue("@hqRemark", this.hqRemark);
                cmd.Parameters.AddWithValue("@utrNo", this.utrNo);                
                cmd.Parameters.AddWithValue("@batchId", this.batchId);
                cmd.Parameters.AddWithValue("@responseCode", this.responseCode);
                cmd.Parameters.AddWithValue("@billId", this.billId);
                cmd.Parameters.AddWithValue("@token", this.token);
                //cmd.Parameters.AddWithValue("@firstInstallmentTransctionId", this.firstInstallmentTransctionId);
                cmd.Parameters.AddWithValue("@userId", this.userId);
                cmd.Parameters.AddWithValue("@response", this.response);
                cmd.Parameters.AddWithValue("@requestId", this.requestId);
                cmd.Parameters.AddWithValue("@descriptionMsg", this.descriptionMsg);
                cmd.Parameters.AddWithValue("@remark", this.remark);
                cmd.Parameters.AddWithValue("@refundAmount", this.refundAmount);               

                cmd.Parameters.AddWithValue("@benfId", this.benfId);
                cmd.Parameters.AddWithValue("@bankIfsc", this.bankIfsc);
                cmd.Parameters.AddWithValue("@bankAccountNo", this.bankAccountNo);
                cmd.Parameters.AddWithValue("@isntallmentNumber", this.isntallmentNumber);
                
                if (this.goDate.ToString().Contains("000") || this.goDate.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@goUploadedDateofShasan", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@goUploadedDateofShasan", this.goDate);

                    }
                    
                
                cmd.Parameters.AddWithValue("@goFile", this.goFile);


                //proposed parameter
                
                    if (this.proposedDate.ToString().Contains("000")|| this.proposedDate.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@proposedDate", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@proposedDate", this.proposedDate);

                    }
                    if (this.anumodanDate.ToString().Contains("000") || this.anumodanDate.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@anumodanDate", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@anumodanDate", this.anumodanDate);

                    }
                cmd.Parameters.AddWithValue("@vidhayakZoneId", this.vidhayakZoneId);
                cmd.Parameters.AddWithValue("@vidhayakDistrictId", this.vidhayakDistrictId);
                cmd.Parameters.AddWithValue("@vidhayakSeatTypeId", this.vidhayakSeatTypeId);
                cmd.Parameters.AddWithValue("@vidhayakElectionYearId", this.vidhayakElectionYearId);
                cmd.Parameters.AddWithValue("@vidhayakName", this.vidhayakName);
                cmd.Parameters.AddWithValue("@nodalDistrictId", this.nodalDistrictId);
                cmd.Parameters.AddWithValue("@seatTypeId", this.seatTypeId);
                cmd.Parameters.AddWithValue("@electionYearId", this.electionYearId);
                cmd.Parameters.AddWithValue("@vidhayakSeatId", this.vidhayakSeatId);
                cmd.Parameters.AddWithValue("@workDetails", this.workDetails);
                cmd.Parameters.AddWithValue("@hqId", this.hqId);
                cmd.Parameters.AddWithValue("@districtId", this.districtId);
                cmd.Parameters.AddWithValue("@divisionId", this.divisionId);
                cmd.Parameters.AddWithValue("@bastiId", this.bastiId);
                cmd.Parameters.AddWithValue("@wardId", this.wardId);
                cmd.Parameters.AddWithValue("@planId", this.planId);
                cmd.Parameters.AddWithValue("@yearId", this.yearId);
                cmd.Parameters.AddWithValue("@workTypeId", this.workTypeId);
                cmd.Parameters.AddWithValue("@architectId", this.architectId);
                cmd.Parameters.AddWithValue("@workName", this.workName);                
                cmd.Parameters.AddWithValue("@referenceName", this.referenceName);
                cmd.Parameters.AddWithValue("@sambodhitMahanubhav", this.sambodhitMahanubhav);
                cmd.Parameters.AddWithValue("@proposedAmount", this.proposedAmount);
                cmd.Parameters.AddWithValue("@currentStage", this.currentStage);
                cmd.Parameters.AddWithValue("@remarks", this.remarks);
                cmd.Parameters.AddWithValue("@firstInstallmentByHQ", this.firstInstallmentByHQ);
                cmd.Parameters.AddWithValue("@centageByHQ", this.centageByHQ);
                if (this.firstInstallmentByHQOnDate.ToString().Contains("000") || this.firstInstallmentByHQOnDate.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@firstInstallmentByHQOnDate", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@firstInstallmentByHQOnDate", this.firstInstallmentByHQOnDate);

                }
                if (this.IAAssignedOn.ToString().Contains("000") || this.IAAssignedOn.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@IAAssignedOn", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@IAAssignedOn", this.IAAssignedOn);
                }

                cmd.Parameters.AddWithValue("@frstInstallmentLetterNoByHQ", this.frstInstallmentLetterNoByHQ);


                //Sanctioned parameter
                //if (this.optMode == "UpdateProposedWorkToSanction" || this.optMode == "insert")
                //{
                if (this.dateOfStart.ToString().Contains("000") || this.dateOfStart.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@dateOfStart", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@dateOfStart", this.dateOfStart);

                    }
                    if (this.dateOfCompletion.ToString().Contains("000") || this.dateOfCompletion.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@dateOfCompletion", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@dateOfCompletion", this.dateOfCompletion);

                    }
                   
                //}
                cmd.Parameters.AddWithValue("@acceptedMoney", this.acceptedMoney);
                cmd.Parameters.AddWithValue("@financialAcceptedMoney", this.financialAcceptedMoney);
                cmd.Parameters.AddWithValue("@firstEMIRecieved", this.firstEMIRecieved);
                cmd.Parameters.AddWithValue("@workOrderNo", this.workOrderNo);
                cmd.Parameters.AddWithValue("@workCompletedPercentage", this.workCompletedPercentage);
                cmd.Parameters.AddWithValue("@financialWorkCompletedPercentage", this.financialWorkCompletedPercentage);
                cmd.Parameters.AddWithValue("@bondAmount", this.bondAmount);
               
                cmd.Parameters.AddWithValue("@recentWorkStatus", this.recentWorkSatus);

                //if (this.optMode == "UpdateProposedWorkToSanction" || this.optMode == "insert")
                //{
                    if (this.sanctionedDate.ToString().Contains("000") || this.sanctionedDate.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@sanctionedDate", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@sanctionedDate", this.sanctionedDate);

                    }
                    
               //}

                // allotment to vendor
                cmd.Parameters.AddWithValue("@vendorId", this.vendorId);
                //if (this.optMode == "allotWork")
                //{
                    if (this.allotmentDate.ToString().Contains("000") || this.allotmentDate.ToString().Contains("1900"))
                    {
                        cmd.Parameters.AddWithValue("@allotmentDate", "01/01/1900");
                    }
                    else
                    {
                        cmd.Parameters.AddWithValue("@allotmentDate", this.allotmentDate);

                    }
                    
                //}

                // payment to vendor

               
                cmd.Parameters.AddWithValue("@TotalRecievedAmount", this.TotalRecievedAmount);
                cmd.Parameters.AddWithValue("@TotalPaidAmount", this.TotalPaidAmount);


                cmd.Parameters.AddWithValue("@documentId", this.documentId);
                cmd.Parameters.AddWithValue("@fileName", this.fileName);
                cmd.Parameters.AddWithValue("@filePath", this.filePath);
                cmd.Parameters.AddWithValue("@workDocumentId", this.workDocumentId);

                cmd.Parameters.AddWithValue("@isProposedByULB", this.isProposedByULB);
                cmd.Parameters.AddWithValue("@isConfirmByDistrict", this.isConfirmByDistrict);
                cmd.Parameters.AddWithValue("@isConfirmByHQ", this.isConfirmByHQ);
                cmd.Parameters.AddWithValue("@isConfirmByShasan", this.isConfirmByShasan);
                cmd.Parameters.AddWithValue("@isDPRByDistrict", this.isDPRByDistrict);
                cmd.Parameters.AddWithValue("@isDPRByHQ", this.isDPRByHQ);

                cmd.Parameters.AddWithValue("@isDPRByShasan", this.isDPRByShasan);
                cmd.Parameters.AddWithValue("@isDPRByPO", this.isDPRByPO);
                cmd.Parameters.AddWithValue("@isGoUploadedByShasan", this.isGoUploadedByShasan);
                cmd.Parameters.AddWithValue("@isFirstInstallmentByShasan", this.isFirstInstallmentByShasan);
                cmd.Parameters.AddWithValue("@isFirstInstallmentByHQ", this.isFirstInstallmentByHQ);
                cmd.Parameters.AddWithValue("@schemeType", this.schemeType);


                if (this.dateofApprovalOfDistrict.ToString().Contains("000") || this.dateofApprovalOfDistrict.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateofApprovalOfDistrict", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateofApprovalOfDistrict", this.dateofApprovalOfDistrict);

                }
                if (this.dateofApprovalOfHQ.ToString().Contains("000") || this.dateofApprovalOfHQ.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateofApprovalOfHQ", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateofApprovalOfHQ", this.dateofApprovalOfHQ);

                }
                if (this.dateofApprovalOfShasan.ToString().Contains("000") || this.dateofApprovalOfShasan.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateofApprovalOfShasan", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateofApprovalOfShasan", this.dateofApprovalOfShasan);

                }
                if (this.dateofDPRApprovalOfDistrict.ToString().Contains("000") || this.dateofDPRApprovalOfDistrict.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateofDPRApprovalOfDistrict", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateofDPRApprovalOfDistrict", this.dateofDPRApprovalOfDistrict);

                }
                if (this.dateofDPRApprovalOfHQ.ToString().Contains("000") || this.dateofDPRApprovalOfHQ.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateofDPRApprovalOfHQ", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateofDPRApprovalOfHQ", this.dateofDPRApprovalOfHQ);

                }
                if (this.dateofDPRApprovalOfShasan.ToString().Contains("000") || this.dateofDPRApprovalOfShasan.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateofDPRApprovalOfShasan", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateofDPRApprovalOfShasan", this.dateofDPRApprovalOfShasan);

                }
                if (this.dateoFApprovalDPRByPO.ToString().Contains("000") || this.dateoFApprovalDPRByPO.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@dateoFApprovalDPRByPO", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@dateoFApprovalDPRByPO", this.dateoFApprovalDPRByPO);

                }

             cmd.Parameters.AddWithValue("@firstInstallmentRecByDistrict", this.firstInstallmentRecByDistrict);
             cmd.Parameters.AddWithValue("@firstInstallmentCentageByHQ", this.firstInstallmentCentageByHQ);
             cmd.Parameters.AddWithValue("@firstInstallmentGivenByHQ", this.firstInstallmentGivenByHQ);
             cmd.Parameters.AddWithValue("@firstInstallmentGivenAmountbyShasan", this.firstInstallmentGivenAmountbyShasan);

                if (this.tenderStartDate.ToString().Contains("000") || this.tenderStartDate.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@tenderStartDate", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@tenderStartDate", this.tenderStartDate);

                }
                if (this.tenderEndDate.ToString().Contains("000") || this.tenderEndDate.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@tenderEndDate", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@tenderEndDate", this.tenderEndDate);

                }
                cmd.Parameters.AddWithValue("@tenderStatusId", this.tenderStatusId);
                cmd.Parameters.AddWithValue("@proposedAmountByHQ", this.proposedAmountByHQ);

                cmd.Parameters.AddWithValue("@IsRequestedForSecondInstallmentByPO", this.IsRequestedForSecondInstallmentByPO);
                if (this.RequestedForSecondInstallmentOn.ToString().Contains("000") || this.RequestedForSecondInstallmentOn.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@RequestedForSecondInstallmentOn", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@RequestedForSecondInstallmentOn", this.RequestedForSecondInstallmentOn);

                }
               
                cmd.Parameters.AddWithValue("@UCCertificate", this.UCCertificate);
                cmd.Parameters.AddWithValue("@UCCertificate1", this.UCCertificate1);
                cmd.Parameters.AddWithValue("@SecondInstallmentAmountByPO", this.SecondInstallmentAmountByPO);
                cmd.Parameters.AddWithValue("@IsRequestedForSecondInstallmentByDistrict", this.IsRequestedForSecondInstallmentByDistrict);

                if (this.RequestedForSecondInstallmentOnByDistrict.ToString().Contains("000") || this.RequestedForSecondInstallmentOnByDistrict.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@RequestedForSecondInstallmentOnByDistrict", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@RequestedForSecondInstallmentOnByDistrict", this.RequestedForSecondInstallmentOnByDistrict);

                }
               
                cmd.Parameters.AddWithValue("@SecondInstallmentAmountByDistrict", this.SecondInstallmentAmountByDistrict);
                cmd.Parameters.AddWithValue("@IsRequestedForSecondInstallmentByHQ", this.IsRequestedForSecondInstallmentByHQ);

                if (this.SecondInstallmentOnByHQ.ToString().Contains("000") || this.SecondInstallmentOnByHQ.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@SecondInstallmentOnByHQ", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@SecondInstallmentOnByHQ", this.SecondInstallmentOnByHQ);

                }
                if (this.workCompleteDateOfBond.ToString().Contains("000") || this.workCompleteDateOfBond.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@workCompleteDateOfBond", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@workCompleteDateOfBond", this.workCompleteDateOfBond);

                }
                


                cmd.Parameters.AddWithValue("@SecondInstallmentAmountByHQ", this.SecondInstallmentAmountByHQ);
                cmd.Parameters.AddWithValue("@IsRequestedForSecondInstallmentByShasan", this.IsRequestedForSecondInstallmentByShasan);

                if (this.SecondInstallmentOnByShasan.ToString().Contains("000") || this.SecondInstallmentOnByShasan.ToString().Contains("1900"))
                {
                    cmd.Parameters.AddWithValue("@SecondInstallmentOnByShasan", "01/01/1900");
                }
                else
                {
                    cmd.Parameters.AddWithValue("@SecondInstallmentOnByShasan", this.SecondInstallmentOnByShasan);

                }
                
                cmd.Parameters.AddWithValue("@SecondInstallmentAmountByShasan", this.SecondInstallmentAmountByShasan);
                cmd.Parameters.AddWithValue("@SecondInstallmentShasandeshNo", this.SecondInstallmentShasandeshNo);
                cmd.Parameters.AddWithValue("@SecondInstallmentShasandeshDoc", this.SecondInstallmentShasandeshDoc);
                //cmd.Parameters.AddWithValue("@electionYearId", this.electionYearId);


                // manual update work

                cmd.Parameters.AddWithValue("@isBillRequestedOnKoshagar", this.isBillRequestedOnKoshagar);
                cmd.Parameters.AddWithValue("@isFirstInstallmentReturnBill", this.isFirstInstallmentReturnBill);
                cmd.Parameters.AddWithValue("@isSecondBillRequestedOnKoshagar", this.isSecondBillRequestedOnKoshagar);      
                cmd.Parameters.AddWithValue("@secondRequestId", this.secondRequestId);       
                cmd.Parameters.AddWithValue("@secondbatchId", this.secondbatchId);       
                cmd.Parameters.AddWithValue("@secondBillId", this.secondBillId);       
                cmd.Parameters.AddWithValue("@Secondtoken", this.Secondtoken);
                cmd.Parameters.AddWithValue("@firstInstallmentTransctionId", this.firstInstallmentTransctionId);
                cmd.Parameters.AddWithValue("@secondInstallmentTransctionId", this.secondInstallmentTransctionId);                
                cmd.Parameters.AddWithValue("@isSecondInstallmentReturnBill", this.isSecondInstallmentReturnBill);
                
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
        public void markAsRead(out string message)
        {
            string connectionString = conClass.connectString;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_MarkAsRead", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@workId", this.workId);
                cmd.Parameters.AddWithValue("@ipAddress", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddress", this.mcAddress);
                cmd.Parameters.AddWithValue("@username", this.createdBy);
                cmd.Parameters.Add("@msg", System.Data.SqlDbType.NVarChar, 250);
                cmd.Parameters["@msg"].Direction = ParameterDirection.Output;
                con.Open();
                cmd.ExecuteNonQuery();
                message = cmd.Parameters["@msg"].Value.ToString();

            }
        }

        public void updateBeforeIAImage(out string message)
        {
            string connectionString = conClass.connectString;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_updateBeforeIAImage", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@workId", this.workId);
                cmd.Parameters.AddWithValue("@photoUrl", this.workBeforeImageUrl);
                cmd.Parameters.AddWithValue("@remark", this.workBeforeRemark);
                cmd.Parameters.AddWithValue("@optMode", "update");
                cmd.Parameters.Add("@msg", System.Data.SqlDbType.NVarChar, 250);
                cmd.Parameters["@msg"].Direction = ParameterDirection.Output;
                con.Open();
                cmd.ExecuteNonQuery();
                message = cmd.Parameters["@msg"].Value.ToString();

            }
        }
        public DataSet GetBeforeIAImage()
        {
            string connectionString = conClass.connectString;
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlDataAdapter da = new SqlDataAdapter("sp_updateBeforeIAImage", con);
                da.SelectCommand.CommandType = CommandType.StoredProcedure;
                da.SelectCommand.Parameters.AddWithValue("@workId", this.workId);
                da.SelectCommand.Parameters.AddWithValue("@createdBy", this.createdBy);
                da.SelectCommand.Parameters.AddWithValue("@optMode", this.optMode);
                DataSet ds = new DataSet();
                da.Fill(ds);
                return ds;
            }
        }


        public DataTable getDocument()
        {

            DataSet ds = new DataSet();

            ds = getDataSet();
            if (ds != null)
            {
                dsUploadDocuments = ds.Tables[0];
            }
            return dsUploadDocuments;
        }
        public DataSet getWorkDetail()
        {

            DataSet ds = new DataSet();

            ds = getDataSet();
            if (ds != null)
            {
                dsWorkDetails = ds;
            }
            return dsWorkDetails;
        }
        public DataTable getBeneficiaryByWorkId()
        {

            DataSet ds = new DataSet();

            ds = getDataSet();
            if (ds != null)
            {
                dtBenf = ds.Tables[0];

            }
            return dtBenf;
        }
        public DataTable getDocumentByRegistrationId()
        {

            DataSet ds = new DataSet();

            ds = getDataSet();
            if (ds != null)
            {
                dsUploadDocuments = ds.Tables[0];
            }
            return dsUploadDocuments;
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
                    this.vidhayakZoneId = Convert.ToInt32(dr["vidhayakZoneId"].ToString());
                    this.vidhayakDistrictId = Convert.ToInt32(dr["vidhayakDistrictId"].ToString());
                    this.vidhayakSeatTypeId = Convert.ToInt32(dr["vidhayakSeatTypeId"].ToString());
                    this.vidhayakElectionYearId = Convert.ToInt32(dr["vidhayakElectionYearId"].ToString());
                    this.vidhayakSeatId = Convert.ToInt32(dr["vidhayakSeatId"].ToString());
                    this.vidhayakName = (dr["vidhayakName"].ToString());
                    this.nodalDistrictId = Convert.ToInt32(dr["nodalDistrictId"].ToString());
                    this.seatTypeId = Convert.ToInt32(dr["seatTypeId"].ToString());
                    this.electionYearId = Convert.ToInt32(dr["electionYearId"].ToString());
                    this.proposalId = Convert.ToInt32(dr["proposalId"].ToString());
                    this.workId = Convert.ToInt64(dr["workId"].ToString());
                    this.workTypeId = Convert.ToInt32(dr["workTypeId"].ToString());
                    this.planId = Convert.ToInt32(dr["planId"].ToString());
                    this.projectId = Convert.ToInt32(dr["projectId"].ToString());                                      
                    this.zoneId = Convert.ToInt32(dr["zoneId"].ToString());
                    this.districtId = Convert.ToInt32(dr["districtId"].ToString()); 
                    this.divisionId = Convert.ToInt32(dr["divisionId"].ToString());
                    this.bastiId = Convert.ToInt64(dr["bastiId"].ToString());
                    this.wardId = Convert.ToInt64(dr["wardId"].ToString());
                    this.workOrderNo = dr["workOrderNo"].ToString();
                    this.guidDetail = dr["guidDetail"].ToString();
                    this.recentWorkSatus = dr["recentWorkSatus"].ToString();
                    this.workName = dr["workName"].ToString();
                    this.qty = dr["qty"].ToString();
                    this.beforePhoto = dr["beforePhoto"].ToString();
                    this.wardName = dr["wardName"].ToString();
                    this.applicationType = dr["applicationType"].ToString();
                    this.currentStage = dr["currentStage"].ToString();
                    this.hqRemark = dr["hqRemark"].ToString();
                    this.referenceName = dr["referenceName"].ToString();
                    this.sambodhitMahanubhav = dr["sambodhitMahanubhav"].ToString();
                    this.IAId = Convert.ToInt32(dr["IAId"].ToString());
                    this.yearId = Convert.ToInt32(dr["yearId"].ToString());
                    //this.electionYearId = Convert.ToInt32(dr["electionYearId"].ToString());
                    this.vendorId = Convert.ToInt32(dr["vendorId"].ToString());
                   
                    this.acceptedMoney = Convert.ToDecimal(dr["acceptedMoney"].ToString());
                    this.proposedAmount = Convert.ToDecimal(dr["proposedAmount"].ToString());

                    this.PaidAmountBySuda = Convert.ToDecimal(dr["PaidAmountBySuda"].ToString());
                    this.ExpenseAmountByDistrict = Convert.ToDecimal(dr["ExpenseAmountByDistrict"].ToString());
                    this.refundAmount = Convert.ToDecimal(dr["refundAmount"].ToString());
                    this.bondAmount = Convert.ToDecimal(dr["bondAmount"].ToString());
                    this.financialAcceptedMoney = Convert.ToDecimal(dr["financialAcceptedMoney"].ToString());
                    this.firstEMIRecieved = Convert.ToDecimal(dr["firstEMIRecieved"].ToString());
                    this.workCompletedPercentage = Convert.ToDecimal(dr["workCompletedPercentage"].ToString());
                    this.financialWorkCompletedPercentage = Convert.ToDecimal(dr["financialWorkCompletedPercentage"].ToString());
                    this.TotalRecievedAmount = Convert.ToDecimal(dr["TotalRecievedAmount"].ToString());
                    this.TotalPaidAmount = Convert.ToDecimal(dr["TotalPaidAmount"].ToString());
                    this.firstInstallmentByShasan = Convert.ToDecimal(dr["firstInstallmentByShasan"].ToString());
                    this.firstInstallmentByHQ = Convert.ToDecimal(dr["firstInstallmentByHQ"].ToString());
                    this.centageByHQ = Convert.ToDecimal(dr["centageByHQ"].ToString());
                    this.firstInstallmentByShasanOnDate = dr["firstInstallmentByShasanOnDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["firstInstallmentByShasanOnDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.firstInstallmentByHQOnDate = dr["firstInstallmentByHQOnDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["firstInstallmentByHQOnDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.frstInstallmentLetterByHQ = dr["frstInstallmentLetterByHQ"].ToString();
                    this.frstInstallmentLetterNoByHQ = dr["frstInstallmentLetterNoByHQ"].ToString();
                    this.tenderStatusId =Convert.ToInt32( dr["tenderStatusId"].ToString());
                    this.tenderStatus = dr["tenderStatus"].ToString();
                    this.tenderRemark = dr["tenderRemark"].ToString();
                    this.proposedAmountByHQ = Convert.ToDecimal(dr["proposedAmountByHQ"].ToString());
                    this.mouFile = dr["mouFile"].ToString();
                    this.loaFile = dr["loaFile"].ToString();
                    this.dprPath = dr["dprPath"].ToString();
                    this.goFile = dr["goFile"].ToString();
                    this.goNo = dr["goNo"].ToString();
                    this.IAAssignedOn = dr["IAAssignedOn"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["IAAssignedOn"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.tenderEndDate = dr["tenderEndDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["tenderEndDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.tenderStartDate = dr["tenderStartDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["tenderStartDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.proposedDate =dr["proposedDate"]!=null? Convert.ToDateTime(Convert.ToDateTime(dr["proposedDate"].ToString()).ToString("MM/dd/yyyy")): Convert.ToDateTime("01/01/1900");
                    this.dateOfCompletion = dr["dateOfCompletion"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateOfCompletion"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.dateOfStart = dr["dateOfStart"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateOfStart"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.sanctionedDate = dr["sanctionedDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["sanctionedDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.allotmentDate = dr["allotmentDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["allotmentDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.anumodanDate = dr["anumodanDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["anumodanDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.isProposedByULB = Convert.ToBoolean(dr["isProposedByULB"].ToString());
                    this.anumodanDate = dr["anumodanDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["anumodanDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isConfirmByDistrict = Convert.ToBoolean(dr["isConfirmByDistrict"].ToString());
                    this.dateofApprovalOfDistrict = dr["dateofApprovalOfDistrict"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateofApprovalOfDistrict"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isConfirmByHQ = Convert.ToBoolean(dr["isConfirmByHQ"].ToString());
                    this.dateofApprovalOfHQ = dr["dateofApprovalOfHQ"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateofApprovalOfHQ"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isConfirmByShasan = Convert.ToBoolean(dr["isConfirmByShasan"].ToString());
                    this.dateofApprovalOfShasan = dr["dateofApprovalOfShasan"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateofApprovalOfShasan"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isDPRByDistrict = Convert.ToBoolean(dr["isDPRByDistrict"].ToString());
                    this.dateofDPRApprovalOfDistrict = dr["dateofDPRApprovalOfDistrict"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateofDPRApprovalOfDistrict"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isDPRByHQ = Convert.ToBoolean(dr["isDPRByHQ"].ToString());
                    this.dateofDPRApprovalOfHQ = dr["dateofDPRApprovalOfHQ"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateofDPRApprovalOfHQ"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isDPRByPO = Convert.ToBoolean(dr["isDPRByPO"].ToString());
                    this.dateoFApprovalDPRByPO = dr["dateoFApprovalDPRByPO"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateoFApprovalDPRByPO"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isDPRByShasan = Convert.ToBoolean(dr["isDPRByShasan"].ToString());
                    this.dateofDPRApprovalOfShasan = dr["dateofDPRApprovalOfShasan"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["dateofDPRApprovalOfShasan"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isFirstInstallmentByHQ = Convert.ToBoolean(dr["isFirstInstallmentByHQ"].ToString());
                    this.goDate = dr["goDate"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["goDate"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");

                    this.isFirstInstallmentByShasan = Convert.ToBoolean(dr["isFirstInstallmentByShasan"].ToString());
                    
                    this.isGoUploadedByShasan = Convert.ToBoolean(dr["isGoUploadedByShasan"].ToString());
                    this.isProposedByULB = Convert.ToBoolean(dr["isProposedByULB"].ToString());


                    this.IsRequestedForSecondInstallmentByPO = Convert.ToBoolean(dr["IsRequestedForSecondInstallmentByPO"].ToString());
                    this.RequestedForSecondInstallmentOn = dr["RequestedForSecondInstallmentOn"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["RequestedForSecondInstallmentOn"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.SecondInstallmentAmountByPO = Convert.ToDecimal(dr["SecondInstallmentAmountByPO"].ToString());
                   
                    this.IsRequestedForSecondInstallmentByDistrict = Convert.ToBoolean(dr["IsRequestedForSecondInstallmentByDistrict"].ToString());
                    this.RequestedForSecondInstallmentOnByDistrict = dr["RequestedForSecondInstallmentOnByDistrict"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["RequestedForSecondInstallmentOnByDistrict"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.SecondInstallmentAmountByDistrict = Convert.ToDecimal(dr["SecondInstallmentAmountByDistrict"].ToString());

                    this.IsRequestedForSecondInstallmentByHQ = Convert.ToBoolean(dr["IsRequestedForSecondInstallmentByHQ"].ToString());
                    this.SecondInstallmentOnByHQ = dr["SecondInstallmentOnByHQ"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["SecondInstallmentOnByHQ"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.SecondInstallmentAmountByHQ = Convert.ToDecimal(dr["SecondInstallmentAmountByHQ"].ToString());
                   
                    this.IsRequestedForSecondInstallmentByShasan = Convert.ToBoolean(dr["IsRequestedForSecondInstallmentByShasan"].ToString());
                    this.SecondInstallmentOnByShasan = dr["SecondInstallmentOnByShasan"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["SecondInstallmentOnByShasan"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.SecondInstallmentAmountByShasan = Convert.ToDecimal(dr["SecondInstallmentAmountByShasan"].ToString());
                    this.financialWorkCompletedPercentage = Convert.ToDecimal(dr["financialWorkCompletedPercentage"].ToString());
                    this.workCompletedPercentage = Convert.ToDecimal(dr["workCompletedPercentage"].ToString());

                    this.UCCertificate = dr["UCCertificate"].ToString();
                    this.mbBook = dr["mbBook"].ToString();
                    this.UCCertificate1 = dr["UCCertificate1"].ToString();
                    this.progressPhoto1 = dr["progressPhoto1"].ToString();
                    this.afterPhoto = dr["afterPhoto"].ToString();
                    this.SecondInstallmentShasandeshDoc = dr["SecondInstallmentShasandeshDoc"].ToString();
                    this.SecondInstallmentShasandeshNo = dr["SecondInstallmentShasandeshNo"].ToString();
                    this.workCompleteDateOfBond = dr["workCompleteDateOfBond"] != null ? Convert.ToDateTime(Convert.ToDateTime(dr["workCompleteDateOfBond"].ToString()).ToString("MM/dd/yyyy")) : Convert.ToDateTime("01/01/1900");
                    this.dsUploadDocuments = ds.Tables[1];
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

        public void UpdateGeoLocation(out string message)
        {
            string connectionString = conClass.connectString;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_UpdateGeoLocation", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@workId", this.workId);
                cmd.Parameters.AddWithValue("@ipAddress", this.ipAddress);
                cmd.Parameters.AddWithValue("@mcAddress", this.mcAddress);
                cmd.Parameters.AddWithValue("@latitude", this.latitude);
                cmd.Parameters.AddWithValue("@longitude", this.longitude);
                cmd.Parameters.AddWithValue("@username", this.createdBy);
                cmd.Parameters.Add("@msg", System.Data.SqlDbType.NVarChar, 250);
                cmd.Parameters["@msg"].Direction = ParameterDirection.Output;
                con.Open();
                cmd.ExecuteNonQuery();
                message = cmd.Parameters["@msg"].Value.ToString();

            }
        }
    }
}