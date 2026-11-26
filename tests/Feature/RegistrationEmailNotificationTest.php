<?php

namespace Tests\Feature;

use App\Mail\NewRegistrationAdminAlertMail;
use App\Mail\RegistrationReceivedMail;
use App\Mail\RegistrationStatusUpdatedMail;
use App\Mail\StaffUserWelcomeMail;
use App\Models\Registration;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class RegistrationEmailNotificationTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_registration_sends_confirmation_and_admin_alert_emails(): void
    {
        Mail::fake();

        $formData = [
            'type' => 'delegate',
            'full_name' => 'Capt. Alexander Vance',
            'email' => 'alexander.vance@maritime-example.com',
            'phone' => '+91 9876543210',
            'organization' => 'Global Marine Logistics',
            'designation' => 'Fleet Operations Director',
            'industry' => 'Shipping & Ports',
            'pass_tier' => 'VIP Executive Pass',
            'message' => 'Looking forward to the decarbonization panel.',
        ];

        $response = $this->post(route('register'), $formData);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $this->assertDatabaseHas('registrations', [
            'full_name' => 'Capt. Alexander Vance',
            'email' => 'alexander.vance@maritime-example.com',
            'phone' => '+91 9876543210',
            'organization' => 'Global Marine Logistics',
            'designation' => 'Fleet Operations Director',
            'pass_tier' => 'VIP Executive Pass',
        ]);

        // Assert attendee confirmation email was sent
        Mail::assertSent(RegistrationReceivedMail::class, function (RegistrationReceivedMail $mail) {
            return $mail->hasTo('alexander.vance@maritime-example.com')
                && $mail->registration->full_name === 'Capt. Alexander Vance'
                && count($mail->attachments()) === 1;
        });

        // Assert admin secretariat alert email was sent
        Mail::assertSent(NewRegistrationAdminAlertMail::class, function (NewRegistrationAdminAlertMail $mail) {
            return $mail->registration->full_name === 'Capt. Alexander Vance';
        });
    }

    public function test_admin_updating_registration_status_to_approved_sends_pass_voucher_email(): void
    {
        Mail::fake();

        $admin = User::factory()->create([
            'role' => 'SYSTEM ADMIN',
        ]);

        $registration = Registration::create([
            'type' => 'delegate',
            'full_name' => 'Dr. Sunita Sharma',
            'email' => 'sunita.sharma@port-tech.org',
            'organization' => 'Port Innovation Council',
            'pass_tier' => 'VIP Executive Pass',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($admin)->put(route('admin.registrations.status', $registration), [
            'status' => 'approved',
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $registration->refresh();
        $this->assertEquals('approved', $registration->status);

        Mail::assertSent(RegistrationStatusUpdatedMail::class, function (RegistrationStatusUpdatedMail $mail) {
            return $mail->hasTo('sunita.sharma@port-tech.org')
                && $mail->status === 'approved'
                && count($mail->attachments()) === 1;
        });
    }

    public function test_admin_updating_registration_status_to_rejected_sends_waitlist_email(): void
    {
        Mail::fake();

        $admin = User::factory()->create([
            'role' => 'SYSTEM ADMIN',
        ]);

        $registration = Registration::create([
            'type' => 'delegate',
            'full_name' => 'John Doe',
            'email' => 'john.doe@waitlist-test.com',
            'organization' => 'Maritime Logistics Co',
            'pass_tier' => 'Standard Summit Pass',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($admin)->put(route('admin.registrations.status', $registration), [
            'status' => 'rejected',
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $registration->refresh();
        $this->assertEquals('rejected', $registration->status);

        Mail::assertSent(RegistrationStatusUpdatedMail::class, function (RegistrationStatusUpdatedMail $mail) {
            return $mail->hasTo('john.doe@waitlist-test.com')
                && $mail->status === 'rejected';
        });
    }

    public function test_admin_creating_staff_user_sends_welcome_email(): void
    {
        Mail::fake();

        $admin = User::factory()->create([
            'role' => 'SYSTEM ADMIN',
        ]);

        $response = $this->actingAs($admin)->post(route('admin.settings.users.store'), [
            'name' => 'Operations Editor',
            'email' => 'editor@marports-staff.com',
            'role' => 'EDITOR',
            'password' => 'SecurePass2027!',
            'phone' => '+91 9998887776',
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        $this->assertDatabaseHas('users', [
            'email' => 'editor@marports-staff.com',
            'role' => 'EDITOR',
        ]);

        Mail::assertSent(StaffUserWelcomeMail::class, function (StaffUserWelcomeMail $mail) {
            return $mail->hasTo('editor@marports-staff.com')
                && $mail->plainPassword === 'SecurePass2027!';
        });
    }

    public function test_registration_received_mail_renders_view_properly(): void
    {
        $registration = new Registration([
            'type' => 'delegate',
            'full_name' => 'Capt. Alexander Vance',
            'email' => 'alexander.vance@maritime-example.com',
            'phone' => '+91 9876543210',
            'organization' => 'Global Marine Logistics',
            'designation' => 'Fleet Operations Director',
            'pass_tier' => 'VIP Executive Pass',
            'message' => 'Test message',
            'status' => 'confirmed',
        ]);
        $registration->id = 12;

        $mailable = new RegistrationReceivedMail($registration);

        $html = $mailable->render();

        $this->assertStringContainsString('Capt. Alexander Vance', $html);
        $this->assertStringContainsString('Ref #00012', $html);
        $this->assertStringContainsString('VIP Executive Pass', $html);
        $this->assertStringContainsString('Taj Coromandel, Chennai', $html);
    }

    public function test_all_registration_fields_are_mandatory_including_phone_and_designation(): void
    {
        $response = $this->post(route('register'), []);

        $response->assertSessionHasErrors([
            'full_name',
            'email',
            'phone',
            'organization',
            'designation',
            'pass_tier',
        ]);
    }

    public function test_sponsor_and_awards_registrations_store_phone_number_in_database(): void
    {
        Mail::fake();

        // Sponsor tab registration
        $sponsorData = [
            'type' => 'sponsor',
            'full_name' => 'Michael Chang',
            'email' => 'michael@singapore-logistics.com',
            'phone' => '+65 9123 4567',
            'organization' => 'Apex Marine Logistics',
            'designation' => 'Regional Vice President',
            'pass_tier' => 'Title Sponsor',
        ];

        $responseSponsor = $this->post(route('register'), $sponsorData);
        $responseSponsor->assertSessionHasNoErrors();

        $this->assertDatabaseHas('registrations', [
            'type' => 'sponsor',
            'full_name' => 'Michael Chang',
            'email' => 'michael@singapore-logistics.com',
            'phone' => '+65 9123 4567',
            'organization' => 'Apex Marine Logistics',
            'designation' => 'Regional Vice President',
            'pass_tier' => 'Title Sponsor',
        ]);

        // Awards tab registration
        $awardsData = [
            'type' => 'awards',
            'full_name' => 'Capt. Rajesh Nair',
            'email' => 'rajesh.nair@cochin-shipyard.org',
            'phone' => '+91 98470 12345',
            'organization' => 'Cochin Shipyard Limited',
            'designation' => 'Chief General Manager',
            'pass_tier' => 'Port Infrastructure Excellence Award',
        ];

        $responseAwards = $this->post(route('register'), $awardsData);
        $responseAwards->assertSessionHasNoErrors();

        $this->assertDatabaseHas('registrations', [
            'type' => 'awards',
            'full_name' => 'Capt. Rajesh Nair',
            'email' => 'rajesh.nair@cochin-shipyard.org',
            'phone' => '+91 98470 12345',
            'organization' => 'Cochin Shipyard Limited',
            'designation' => 'Chief General Manager',
            'pass_tier' => 'Port Infrastructure Excellence Award',
        ]);
    }
}
