import Button from "../component/Button";
import InputField from "../component/InputField";
import PasswordField from "../component/PasswordField";
import Toast from "../component/Toast";
import styles from "./Testing.module.css";


function Testing() {
    return (<>

                <h1>Testing Place</h1>

                      {/* Input Field testing for EBM project */}
      <div>
        <InputField layout="lg" /><br />
        <InputField layout="md" /><br />
        <InputField layout="sm" /><br />
        <InputField layout="fw" />
      </div>

      {/* button testing for EBM project */}
      <div>
        <Button layout="lg">Button</Button><br />
        <Button layout="lg" color="accent">Button</Button><br />
        <Button layout="lg" color="neutral">Button</Button><br />
        <Button layout="lg" color="secondary">Button</Button><br />
        <Button layout="lg" fill="outline">Button</Button><br />
        <Button layout="lg" fill="text">Button</Button><br />
      </div>

      {/* testing for password fields */}

      <PasswordField layout="lg"/>
      <PasswordField layout="fullWidth"/>
      <PasswordField layout="md"/>
      <PasswordField layout="sm"/>


  <div className={styles.center}>
    <p>TYPE 1</p>
    <Toast type="success"/>
    <p>TYPE 2</p>
    <Toast type="fail"/>
    <p>TYPE 3</p>
    <Toast type="issue"/>
    <p>TYPE 4</p>
    <Toast type="incomplete"/>
 
  </div>

            </>
    );
}

export default Testing;
