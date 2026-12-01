-- Pre-launch "Register Your Interest" form
alter table form_submissions drop constraint if exists form_submissions_type_check;
alter table form_submissions add constraint form_submissions_type_check
  check (type in ('expression_of_interest', 'team_interest', 'sponsor_enquiry', 'general_contact', 'prospectus_request', 'newsletter'));
