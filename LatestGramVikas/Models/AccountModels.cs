using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Data.Entity;
using System.Globalization;
using System.Linq;
using System.Web.Security;

namespace GramVikas.Models
{
    public class UsersContext : DbContext
    {
        public UsersContext()
            : base(conClass.connectString)
        {
        }

        public DbSet<UserProfile> UserProfiles { get; set; }
    }

    [Table("UserProfile")]
    public class UserProfile
    {
        [Key]
        [DatabaseGeneratedAttribute(DatabaseGeneratedOption.Identity)]
        public int UserId { get; set; }
        public int companyId { get; set; }
        public int projectId { get; set; }
        public string UserName { get; set; }
        public string FirstName { get; set; }
        public string parentId { get; set; }
        public string referralId { get; set; }
        public string mobileNo { get; set; }
        public string adharNo { get; set; }
        public string PanNo { get; set; }
        public string userCode { get; set; }
        public bool isCompanyUser { get; set; }
        public int? districtId { get; set; } 
        public int? divisionId { get; set; }
        public int? seatId { get; set; }
        public int? seatTypeId { get; set; } 
    }

    public class RegisterExternalLoginModel
    {
        [Required]
        [Display(Name = "User name")]
        public string UserName { get; set; }

        public string ExternalLoginData { get; set; }
    }
    public class AttachmentsModel
    {
        public long AttachmentID { get; set; }
        public string FileName { get; set; }
        public string Path { get; set; }
        public bool isdeleted { get; set; }
        public string deletedBy { get; set; }
        public DateTime deletedDate { get; set; }
        public string deletedRemark { get; set; }
    }
    public class LocalPasswordModel
    {
        [Required]
        [DataType(DataType.Password)]
        [Display(Name = "Current password")]
        public string OldPassword { get; set; }

        [Required]
        [StringLength(100, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 6)]
        [DataType(DataType.Password)]
        [Display(Name = "New password")]
        public string NewPassword { get; set; }

        [DataType(DataType.Password)]
        [Display(Name = "Confirm new password")]
        [Compare("NewPassword", ErrorMessage = "The new password and confirmation password do not match.")]
        public string ConfirmPassword { get; set; }
    }

    public class LoginModel
    {
        [Required]
        [Display(Name = "User name")]
        public string UserName { get; set; }

        [Required]
        [DataType(DataType.Password)]
        [Display(Name = "Password")]
        public string Password { get; set; }

        [Display(Name = "Remember me?")]
        public bool RememberMe { get; set; }
    }

    public class RegisterModel
    {
        [Required]
        [Display(Name = "User name")]        
        [StringLength(100, MinimumLength = 4)]       
        public string UserName { get; set; }


        public string userCode { get; set; }
        [Required]
        [StringLength(100, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 6)]
        [DataType(DataType.Password)]
        [Display(Name = "Password")]
        public string Password { get; set; }

        [DataType(DataType.Password)]
        [Display(Name = "Confirm password")]
        [Compare("Password", ErrorMessage = "The password and confirmation password do not match.")]
        public string ConfirmPassword { get; set; }

        
        public int companyId { get; set; }
        public string token { get; set; }
        public string Email { get; set; }
        public int projectId { get; set; }
        public bool isCompanyUser { get; set; }
        public int AllowedUsers { get; set; }
        public int CreatedUsers { get; set; }
        public int RoleId { get; set; }
        public string FirstName { get; set; }
        public string parentId { get; set; }
        public string referralId { get; set; }

       
        public string mobileNo { get; set; }

        public string adharNo { get; set; }
        public string PanNo { get; set; }

        public int districtId { get; set; }
        public int divisionId { get; set; }
        public int seatId { get; set; }
        public int seatTypeId { get; set; } 

    }


    public class ForgetPassword
    {
        [Required]
        [Display(Name = "Email")]
        [StringLength(100, MinimumLength = 4)]
        [RegularExpression(@"[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}", ErrorMessage = "Please enter correct email")]
        public string Email { get; set; }

    }

    public class ExternalLogin
    {
        public string Provider { get; set; }
        public string ProviderDisplayName { get; set; }
        public string ProviderUserId { get; set; }
    }

    

    public class signup
    {
        public int id { get; set; }
       
        public bool isActive { get; set; }
        [Required]
        [Display(Name = "Name")]
        [StringLength(100, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 4)]
        public string FirstName { get; set; }

        
        [Display(Name = "Parent Code")]
        [StringLength(6, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 6)]
        public string parentId { get; set; }

        [Required]
        [Display(Name = "Refferal Code")]
        [StringLength(6, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 6)]
        public string referralId { get; set; }

        [Required]
        [Display(Name = "Mobile No.")]
        [StringLength(12, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 10)]
        public string mobileNo { get; set; }

        [Required]
        [Display(Name = "Adhar No.")]       
        [StringLength(12, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 12)]
        public string adharNo { get; set; }

        [StringLength(10, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 10)]
        public string PanNo { get; set; }

        public string userCode { get; set; }
        public string bzpWalletAddress { get; set; }
        public string tronWalletAddress { get; set; }

        [Required]
        [Display(Name = "User name")]
        [StringLength(100, MinimumLength = 4)]
        [RegularExpression(@"[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}", ErrorMessage = "Please enter correct email")]
        public string UserName { get; set; }

        [Required]
        [StringLength(100, ErrorMessage = "The {0} must be at least {2} characters long.", MinimumLength = 6)]
        [DataType(DataType.Password)]
        [Display(Name = "Password")]
        public string Password { get; set; }

        [DataType(DataType.Password)]
        [Display(Name = "Confirm password")]
        [Compare("Password", ErrorMessage = "The password and confirmation password do not match.")]
        public string ConfirmPassword { get; set; }


        public int companyId { get; set; }
        public string token { get; set; }
        public int projectId { get; set; }
        public bool isCompanyUser { get; set; }      
        public int RoleId { get; set; }
        public int districtId { get; set; }
        public int divisionId { get; set; }
        public int seatId { get; set; }
        public int seatTypeId { get; set; }

    }
}
