namespace GramVikas.Models
{
    public class CheckUserPermission : commonClass
    {
        public string permission { get; set; }
        public bool CHECK_USER_ROLE_PERMISSION(string permission, string userID)
        {
            this.createdBy = userID;
            this.permission = permission;
            return PermissionCheck.PermissionCheck.check(userID, permission, conClass.connectString);
        }
        public bool CHECK_IF_USER_IS_VALID()
        {            
            return PermissionCheck.PermissionCheck.checkValidation(conClass.connectString);
        }
    }
}