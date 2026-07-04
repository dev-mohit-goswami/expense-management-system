package expensemoney.example.moneymanagement.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import expensemoney.example.moneymanagement.dto.profile.ProfileResponseDTO;
import expensemoney.example.moneymanagement.dto.profile.UpdateProfileRequestDTO;
import expensemoney.example.moneymanagement.service.ProfileService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/profile")
    public ProfileResponseDTO getProfile() {
        return profileService.getProfile();
    }
    @PutMapping("/profile")
public ProfileResponseDTO updateProfile(
        @RequestBody UpdateProfileRequestDTO dto) {

    return profileService.updateProfile(dto);
}
}