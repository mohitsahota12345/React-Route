import React from "react";
import { Form, Input, Button, Checkbox, Radio } from "antd";
import { Link } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";

export default function Signup() {
  const onFinish = (values) => {
    if (values.password !== values.confirm) {
      alert("Passwords do not match");
      return;
    }
    if (!values.terms) {
      alert("Please accept terms & conditions");
      return;
    }
    alert("Signup successful!");
    // do not redirect manually; use Link for navigation to Login
  };

  return (
    <AuthLayout>
      <div className="bg-white/10 backdrop-blur-lg w-full max-w-md p-10 rounded-3xl shadow-2xl border border-white/20  transition-transform duration-500 hover:shadow-3xl">
        <h2 className="text-4xl font-bold mb-6 text-center text-white tracking-wide uppercase drop-shadow-lg">
          Create Account
        </h2>
        <Form layout="vertical" onFinish={onFinish} className="space-y-5 !p-6">
          <Form.Item
            label="Full Name"
            name="name"
            rules={[
              { required: true, message: "Please enter your full name!" },
              {
                pattern: /^[A-Za-z ]+$/,
                message: "Full name should not contain extra spaces or numbers!",
              },
            ]}
          >
            <Input
              placeholder="Full Name"
              className="w-full px-5 py-3 rounded-xl border border-white/40 bg-white/10 placeholder-white/70 text-white outline-none focus:border-white focus:ring-2 focus:ring-white/50 transition-all duration-300 hover:border-white/80 hover:shadow-md"
            />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Enter a valid email!" },
            ]}
          >
            <Input
              placeholder="Email"
              className="w-full px-5 py-3 rounded-xl border border-white/40 bg-white/10 placeholder-white/70 text-white outline-none focus:border-white focus:ring-2 focus:ring-white/50 transition-all duration-300 hover:border-white/80 hover:shadow-md"
            />
          </Form.Item>
          <Form.Item
            label="Phone"
            name="phone"
            rules={[
              { required: true, message: "Please enter your phone number!" },
              {
                pattern: /^[0-9]{10}$/,
                message: "Phone number should be 10 digits",
              },
            ]}
          >
            <Input
              placeholder="Phone"
              className="w-full px-5 py-3 rounded-xl border border-white/40 bg-white/10 placeholder-white/70 text-white outline-none focus:border-white focus:ring-2 focus:ring-white/50 transition-all duration-300 hover:border-white/80 hover:shadow-md"
            />
          </Form.Item>
          <Form.Item
            label="Gender"
            name="gender"
            initialValue="Male"
            rules={[{ required: true, message: "Select your gender!" }]}
          >
            <Radio.Group className="text-white">
              <Radio value="Male" className="mr-4 text-white">
                Male
              </Radio>
              <Radio value="Female" className="mr-4 text-white">
                Female
              </Radio>
              <Radio value="Other" className="text-white">
                Other
              </Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter password!" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
            hasFeedback
          >
            <Input.Password
              placeholder="Password"
              className="w-full px-5 py-3 rounded-xl border border-white/40 bg-white/10 placeholder-white/70 text-white outline-none focus:border-white focus:ring-2 focus:ring-white/50 transition-all duration-300 hover:border-white/80 hover:shadow-md"
            />
          </Form.Item>
          <Form.Item
            label="Confirm Password"
            name="confirm"
            dependencies={["password"]}
            hasFeedback
            rules={[
              { required: true, message: "Please confirm password!" },
            ]}
          >
            <Input.Password
              placeholder="Confirm Password"
              className="w-full px-5 py-3 rounded-xl border border-white/40 bg-white/10 placeholder-white/70 text-white outline-none focus:border-white focus:ring-2 focus:ring-white/50 transition-all duration-300 hover:border-white/80 hover:shadow-md"
            />
          </Form.Item>
          <Form.Item
            name="terms"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value
                    ? Promise.resolve()
                    : Promise.reject(new Error("You must accept terms!")),
              },
            ]}
          >
            <Checkbox className="text-white">
              I agree to the <span className="underline">terms & conditions</span>
            </Checkbox>
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full py-3 rounded-xl !bg-gradient-to-r !from-indigo-500 !to-blue-500 font-bold text-lg uppercase tracking-wider shadow-lg hover:from-indigo-600 hover:to-blue-600"
            >
              Sign Up
            </Button>
          </Form.Item>
        </Form>
        <div className="mt-4 text-center text-white/70">
          Already have an account?{" "}
          <Link
            to="/login"
            className="underline cursor-pointer text-blue-300 hover:text-blue-500"
          >
            Login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
