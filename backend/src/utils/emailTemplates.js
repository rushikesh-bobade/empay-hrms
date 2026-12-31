const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const BTN_STYLE =
  'display: inline-block; padding: 14px 28px; background: linear-gradient(135deg, #4d8eff, #571bc1); color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: 700; font-size: 14px; margin: 20px 0;';
const TABLE_STYLE =
  'width: 100%; border-collapse: collapse; margin: 24px 0; background: #f1f5f9; border-radius: 12px; overflow: hidden;';
const LABEL_TD_STYLE =
  'padding: 16px 20px; font-size: 14px; font-weight: 600; color: #475569; width: 35%; border-bottom: 1px solid #e2e8f0;';
const VALUE_TD_STYLE =
  'padding: 16px 20px; font-size: 14px; color: #1e293b; border-bottom: 1px solid #e2e8f0;';
const BADGE_BASE_STYLE =
  'display: inline-block; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;';

const BADGE_VARIANTS = {
  approved: 'background: #dcfce7; color: #15803d;',
  rejected: 'background: #fee2e2; color: #dc2626;',
  warning: 'background: #fef3c7; color: #d97706;',
  info: 'background: #e0f2fe; color: #0369a1;',
};

const baseTemplate = (content) => `
<div style="width: 100%; table-layout: fixed; background-color: #f8fafc; padding: 40px 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">
    <div style="background: linear-gradient(135deg, #4d8eff, #571bc1); padding: 40px 30px; text-align: center;">
      <h1 style="margin: 0; font-size: 28px; font-weight: 800; color: #ffffff; letter-spacing: -0.025em;">EmPay</h1>
    </div>
    <div style="padding: 40px; color: #334155; line-height: 1.6; font-size: 16px;">
      ${content}
    </div>
    <div style="padding: 30px; text-align: center; color: #94a3b8; font-size: 12px;">
      <p style="margin: 4px 0;"><strong>EmPay HRMS Platform</strong></p>
      <p style="margin: 4px 0;">Secure Enterprise Human Resource Management</p>
      <p style="margin: 15px 0 4px;">&copy; ${new Date().getFullYear()} EmPay Ltd. All rights reserved.</p>
      <p style="margin: 4px 0;">You received this email because of your employee account activity.</p>
    </div>
  </div>
</div>
`;

module.exports = {
  leaveStatusEmail: (name, leaveType, startDate, endDate, status) => {
    const badgeVariant = status === 'Approved' ? BADGE_VARIANTS.approved : BADGE_VARIANTS.rejected;
    const content = `
      <h2 style="color: #0f172a; font-size: 22px; font-weight: 700; margin-top: 0; margin-bottom: 16px;">Leave Request Update</h2>
      <p style="margin-bottom: 20px; color: #64748b;">Hi ${escapeHtml(name)},</p>
      <p style="margin-bottom: 20px; color: #64748b;">Your leave request has been processed. Please find the details below:</p>
      <table style="${TABLE_STYLE}">
        <tr>
          <td style="${LABEL_TD_STYLE}">Leave Type</td>
          <td style="${VALUE_TD_STYLE}">${escapeHtml(leaveType)}</td>
        </tr>
        <tr>
          <td style="${LABEL_TD_STYLE}">Duration</td>
          <td style="${VALUE_TD_STYLE}">${escapeHtml(startDate)} to ${escapeHtml(endDate)}</td>
        </tr>
        <tr>
          <td style="${LABEL_TD_STYLE}">Current Status</td>
          <td style="${VALUE_TD_STYLE}"><span style="${BADGE_BASE_STYLE} ${badgeVariant}">${escapeHtml(status)}</span></td>
        </tr>
      </table>
      <p style="margin-bottom: 20px; color: #64748b;">If you have any questions, please contact your department head or HR representative.</p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="${escapeHtml(process.env.FRONTEND_URL || 'http://localhost:5173')}/dashboard" style="${BTN_STYLE}">View Dashboard</a>
      </div>
    `;
    return baseTemplate(content);
  },

  resetPasswordEmail: (name, resetLink) => {
    const content = `
      <h2 style="color: #0f172a; font-size: 22px; font-weight: 700; margin-top: 0; margin-bottom: 16px;">Security: Reset Your Password</h2>
      <p style="margin-bottom: 20px; color: #64748b;">Hi ${escapeHtml(name || 'User')},</p>
      <p style="margin-bottom: 20px; color: #64748b;">We received a request to reset the password for your EmPay HRMS account. To proceed, click the button below:</p>
      <div style="text-align: center; margin: 35px 0;">
        <a href="${escapeHtml(resetLink)}" style="${BTN_STYLE}">Reset My Password</a>
      </div>
      <p style="font-size: 14px; color: #64748b; border-top: 1px solid #f1f5f9; padding-top: 20px;">
        <strong>Security Note:</strong> If you did not request this change, please ignore this email or contact support if you have concerns. This link will expire in 1 hour.
      </p>
    `;
    return baseTemplate(content);
  },

  welcomeEmail: (name, email, password, role, loginUrl) => {
    const roleName = String(role || 'employee').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const content = `
      <h2 style="color: #0f172a; font-size: 22px; font-weight: 700; margin-top: 0; margin-bottom: 16px;">Welcome to the Team!</h2>
      <p style="margin-bottom: 20px; color: #64748b;">Hi ${escapeHtml(name)},</p>
      <p style="margin-bottom: 20px; color: #64748b;">Your official <strong>EmPay HRMS</strong> account is ready. You can now access your employee portal using the credentials below:</p>
      <table style="${TABLE_STYLE}">
        <tr>
          <td style="${LABEL_TD_STYLE}">Email Address</td>
          <td style="${VALUE_TD_STYLE} font-weight: 500;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="${LABEL_TD_STYLE}">Temporary Password</td>
          <td style="${VALUE_TD_STYLE} font-family: 'Courier New', monospace; font-weight: 700; letter-spacing: 1px; color: #571bc1;">${escapeHtml(password)}</td>
        </tr>
        <tr>
          <td style="${LABEL_TD_STYLE}">Designated Role</td>
          <td style="${VALUE_TD_STYLE}">${escapeHtml(roleName)}</td>
        </tr>
      </table>
      <div style="text-align: center; margin: 35px 0;">
        <a href="${escapeHtml(loginUrl)}" style="${BTN_STYLE}">Login to Portal</a>
      </div>
      <div style="background: #fff9eb; padding: 20px; border-radius: 12px; border: 1px solid #ffeeba;">
        <p style="margin: 0; font-size: 14px; color: #926c05;">
          <strong>Action Required:</strong> For your security, you will be prompted to change this temporary password upon your first successful login.
        </p>
      </div>
    `;
    return baseTemplate(content);
  },

  alertEmail: (title, message, type = 'info') => {
    const badgeVariant = BADGE_VARIANTS[type] || BADGE_VARIANTS.info;
    const content = `
      <h2 style="color: #0f172a; font-size: 22px; font-weight: 700; margin-top: 0; margin-bottom: 16px;">System Alert</h2>
      <p style="margin-bottom: 20px; color: #64748b;">An automated HRMS event requires your attention:</p>
      <div style="padding: 24px; background: #f8fafc; border-radius: 12px; border-left: 5px solid ${type === 'warning' ? '#d97706' : '#4d8eff'}; margin: 25px 0;">
        <div style="margin-bottom: 12px;">
          <span style="${BADGE_BASE_STYLE} ${badgeVariant}">${escapeHtml(title)}</span>
        </div>
        <p style="margin: 0; color: #1e293b; font-size: 15px; font-weight: 500;">${escapeHtml(message)}</p>
      </div>
      <p style="margin-bottom: 20px; color: #64748b;">Please log in to the management dashboard to take any necessary actions.</p>
      <div style="text-align: center; margin-top: 30px;">
        <a href="${escapeHtml(process.env.FRONTEND_URL || 'http://localhost:5173')}/admin/dashboard" style="${BTN_STYLE}">Go to Dashboard</a>
      </div>
    `;
    return baseTemplate(content);
  },
};
