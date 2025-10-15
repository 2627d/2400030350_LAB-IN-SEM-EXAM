Register.jsx

import React, { Component } from 'react'

export default class Register extends Component {
  render() {
    return (
     <>
        <h1>Registration Form</h1>
        <p>Fill in the details below to register.</p>
        <form id="regform" onsubmit="return displayData()">
            <fieldset>
                <legend>Personal Information</legend>
              <table>
                
                <tr>
                    <td><label for="name">Name:</label></td>
                    <td><input type="text" name="name" /></td>
                </tr>
                <tr>
                    <td><label for="fn">Father Name:</label></td>
                    <td><input type="text" name="fn" /> </td>
                </tr>
                <tr>
                    <td><label for="dob">Date of Birth:</label></td>
                    <td><input type="date" name="dob" /></td>
                </tr>
                <tr>
                    <td><label for="adr">Address:</label></td>
                    <td><textarea rows={3} colomns="20" name="adr"></textarea></td>
                </tr>
                <tr>
                    <td><label for="email">Email:</label></td>
                    <td><input type="email" name="mail" /></td>
                </tr>
                <tr>
                    <td><label for="gender">Gender:</label></td>
                    <td><input type="radio" name="gender" />Male 
                        <input type="radio" name="gender" />Female
                    </td>
                </tr>
            

            </table></fieldset>
            <table>
                <tr>
                    <td><label for="qf">Qualification:</label></td>
                    <td>
                        <select>
                            <option>UG</option>
                            <option>PG</option>
                            <option>Ph.D</option>
                            <option>Other</option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td><label for="hb">Hobbies:</label></td>
                    <td><input type="checkbox" name="hobbby1" />ReadingBooks
                        <input type="checkbox" name="hobbby2" />WritingBooks
                        <input type="checkbox" name="hobbby1" />WatchingMovies
                        <input type="checkbox" name="hobbby1" />Playing Games
                    </td>
                </tr>
                <tr>
                    <td><label for="uname">Username:</label></td>
                    <td><input type="text" name="uname" /></td>
                </tr>
                <tr>
                    <td><label for="pwd">Password:</label></td>
                    <td><input type="password" name="pwd" /></td>
                </tr>
                <tr>
                    <td><label for="cnfpwd">Confirm Password:</label></td>
                    <td><input type="password" name="cnfpwd" /></td>

                </tr>
                <tr>
                    <td><input type="submit" value="Submit" /></td>
                    <td><input type="reset" value="Reset" /></td>
                </tr>
            </table>
        </form>
     </>
    )
  }
}