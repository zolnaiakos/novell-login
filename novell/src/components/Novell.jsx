export default function Novell(){
    return(
       <div>
            <div className="form">
                <h1>Novell Services Login</h1>

                <form action="">
                <div className="form-row">
                <div className="label-col">Username:</div>
                <div className="input-col">
                <input type="text" name="username" />
            </div>
        </div>

            <div className="form-row">
            <div className="label-col">Password:</div>
            <div className="input-col">
            <input type="password" name="password" />
            </div>
        </div>

        <div class="form-row">
            <div class="label-col">City of<br />Employment:</div>
            <div class="input-col">
                <input type="text" name="city" />
            </div>
        </div>

        <div className="form-row">
            <div className="label-col">Web server: </div>
            <div className="input-col"></div>
            <select name="server" >
                <option value="">-- Choose a server --</option>
                <option value="server1">Server 1</option>
                <option value="server2">Server 2</option>
            </select>
        </div>

        <div className="form-row split-layout">
            <div class="label-col">Please specify<br />your role:</div>
            <div class="input-col radio-group">
            <label><input type="radio" name="role" value="admin" /> Admin</label>
            <label><input type="radio" name="role" value="engineer" /> Engineer</label>
            <label><input type="radio" name="role" value="manager" /> Manager</label>
            <label><input type="radio" name="role" value="guest" /> Guest</label>
            </div>
        </div>

         <div class="form-row split-layout">
            <div class="label-col">Single Sign-on<br />to the following</div>
            <div class="input-col checkbox-group">
                <label><input type="checkbox" name="mail" value="mail" /> Mail</label>
                <label><input type="checkbox" name="payroll" value="payroll" /> Payroll</label>
                <label><input type="checkbox" name="selfservice" value="selfservice" /> Self-service</label>
            </div>
        </div>

        <div className="button-row">
    <input type="submit" value="Login" />
    <input type="reset" value="Reset" />
</div>

</form>
</div>
</div>
);
}